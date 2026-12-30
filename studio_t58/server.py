"""FastAPI web server for the local STUDIO-T58 dashboard and desktop app."""

from __future__ import annotations

import asyncio
import base64
import hashlib
import json
import logging
import os
import re
import time
import webbrowser
from collections.abc import AsyncGenerator, Callable
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import FileResponse, Response, StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from studio_t58.auth import AuthError, YouTubeAuth
from studio_t58.config import AppPaths, ConfigStore
from studio_t58.db import STATUS_NEW, STATUS_QUEUED, STATUS_UPLOADING, Database
from studio_t58.fs_utils import open_in_system_player, reveal_in_file_manager
from studio_t58.kinopoisk import KinopoiskClient, KinopoiskError
from studio_t58.manager import UploadManager
from studio_t58.merger import MergeManager, compute_compat_signature
from studio_t58.scanner import VIDEO_EXTENSIONS, sanitize_title, scan_folder
from studio_t58.thumbnails import ThumbnailCache

logger = logging.getLogger("studio_t58.server")
STATIC_DIR = Path(__file__).parent / "static"


class ScanRequest(BaseModel):
    folder: str | None = None
    recursive: bool | None = None


class PickFolderRequest(BaseModel):
    initial_dir: str | None = None


class PickFilesRequest(BaseModel):
    initial_dir: str | None = None


class OpenExternalRequest(BaseModel):
    url: str


class QueueRequest(BaseModel):
    video_ids: list[int]
    privacy_status: str | None = None


class HideRequest(BaseModel):
    hidden: bool = True


class HideBatchRequest(BaseModel):
    video_ids: list[int]
    hidden: bool = True


class DeleteSourcesRequest(BaseModel):
    part_ids: list[int] | None = None


class DeleteBatchRequest(BaseModel):
    video_ids: list[int]


class ConfigUpdateRequest(BaseModel):
    watch_folder: str | None = None
    max_concurrent: int | None = None
    chunk_size_mb: int | None = None
    privacy_status: str | None = None
    default_description: str | None = None
    default_tags: str | None = None
    recursive_scan: bool | None = None
    hide_completed: bool | None = None
    language: str | None = None
    merge_output_dir: str | None = None
    merge_container: str | None = None
    merge_mode: str | None = None
    merge_quality: str | None = None
    merge_chapters: bool | None = None
    merge_auto_hide_sources: bool | None = None
    ffmpeg_path: str | None = None
    kinopoisk_api_key: str | None = None
    covers_output_dir: str | None = None


class TitleUpdateRequest(BaseModel):
    title: str


class MetadataUpdateRequest(BaseModel):
    title: str | None = None
    description: str | None = None
    tags: str | None = None


class MergeClipItem(BaseModel):
    video_id: int | None = None
    path: str | None = None
    chapter_title: str | None = None


class MergeProbeRequest(BaseModel):
    items: list[MergeClipItem] = Field(default_factory=list)
    container: str = "mkv"
    output_dir: str = ""


class MergeStartRequest(BaseModel):
    items: list[MergeClipItem]
    output_dir: str = ""
    output_name: str = ""
    title: str = ""
    mode: str = "auto"
    container: str = "mkv"
    quality: str = "balanced"
    add_chapters: bool = True
    auto_hide_sources: bool = True
    auto_upload: bool = False
    privacy_status: str | None = None
    queue_if_busy: bool = False


class MergeBatchStartRequest(BaseModel):
    batches: list[MergeStartRequest] = Field(default_factory=list)


class CoverExportRequest(BaseModel):
    data_url: str
    filename: str = "cover"
    output_dir: str = ""


class UploadImageRequest(BaseModel):
    data_url: str


class ApplyFilmToVideoRequest(BaseModel):
    video_id: int
    title: str
    description: str = ""
    tags: str = ""


class RevealFileRequest(BaseModel):
    path: str


def _pick_folder_native(initial_dir: str = "") -> str:
    """Open a native OS folder picker dialog (Windows/macOS/Linux with Tk)."""
    try:
        import tkinter as tk
        from tkinter import filedialog
    except Exception as exc:
        raise RuntimeError(
            "Диалог выбора папки недоступен в этом окружении. Вставь путь вручную."
        ) from exc

    root = tk.Tk()
    root.withdraw()
    try:
        root.attributes("-topmost", True)
    except Exception:
        pass
    try:
        chosen = filedialog.askdirectory(
            initialdir=initial_dir or None,
            title="Выбери папку",
        )
        return chosen or ""
    finally:
        root.destroy()


def _pick_files_native(initial_dir: str = "") -> list[str]:
    """Open a native multi-file picker dialog for video files."""
    try:
        import tkinter as tk
        from tkinter import filedialog
    except Exception as exc:
        raise RuntimeError(
            "Диалог выбора файлов недоступен в этом окружении."
        ) from exc

    patterns = " ".join(f"*{ext}" for ext in sorted(VIDEO_EXTENSIONS))
    root = tk.Tk()
    root.withdraw()
    try:
        root.attributes("-topmost", True)
    except Exception:
        pass
    try:
        chosen = filedialog.askopenfilenames(
            initialdir=initial_dir or None,
            title="Выбери видеофайлы для склейки",
            filetypes=[("Video files", patterns), ("All files", "*.*")],
        )
        return [str(p) for p in chosen] if chosen else []
    finally:
        root.destroy()


def create_app(
    paths: AppPaths | None = None,
    db: Database | None = None,
    config_store: ConfigStore | None = None,
    auth: YouTubeAuth | None = None,
    manager: UploadManager | None = None,
    merger: MergeManager | None = None,
    kinopoisk: KinopoiskClient | None = None,
    pick_folder_fn: Callable[[str], str] | None = None,
    pick_files_fn: Callable[[str], list[str]] | None = None,
    desktop_mode: bool = False,
) -> FastAPI:
    app_paths = paths or AppPaths.from_root(Path(__file__).resolve().parent.parent)
    app_config = config_store or ConfigStore(app_paths.config_file)
    app_db = db or Database(app_paths.db_file)
    app_auth = auth or YouTubeAuth(app_paths.client_secrets, app_paths.token_file)
    app_manager = manager or UploadManager(app_db, app_config, app_auth)
    def _handle_merge_complete(video_id: int, privacy_status: str | None) -> None:
        try:
            enqueued = app_manager.enqueue([video_id], privacy_status=privacy_status)
            if enqueued:
                app_db.log_event(
                    "info",
                    "Склейка автоматически добавлена в очередь YouTube",
                    video_id=video_id,
                )
        except Exception as exc:
            logger.exception("Auto-upload enqueue failed for merged video %s", video_id)
            app_db.log_event(
                "error",
                f"Не удалось поставить склейку в очередь YouTube: {exc}",
                video_id=video_id,
            )

    app_merger = merger or MergeManager(
        app_db,
        app_config,
        app_root=app_paths.root,
        on_merge_complete=_handle_merge_complete,
    )
    app_kp = kinopoisk or KinopoiskClient(app_paths.cache_dir)
    app_thumbs = ThumbnailCache(
        app_paths.cache_dir,
        get_ffmpeg_bin=lambda: app_merger.get_capabilities().ffmpeg_bin,
    )

    folder_picker = pick_folder_fn or _pick_folder_native
    files_picker = pick_files_fn or _pick_files_native

    app = FastAPI(title="STUDIO-T58", version="4.1.0")
    app.state.paths = app_paths
    app.state.config_store = app_config
    app.state.db = app_db
    app.state.auth = app_auth
    app.state.manager = app_manager
    app.state.merger = app_merger
    app.state.kinopoisk = app_kp
    app.state.thumbs = app_thumbs
    app.state.desktop_mode = desktop_mode

    if STATIC_DIR.exists():
        app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")

    def serialize_config(cfg) -> dict[str, Any]:
        return {
            "watch_folder": cfg.watch_folder,
            "max_concurrent": cfg.max_concurrent,
            "chunk_size_mb": cfg.chunk_size_mb,
            "privacy_status": cfg.privacy_status,
            "default_description": cfg.default_description,
            "default_tags": cfg.default_tags,
            "recursive_scan": cfg.recursive_scan,
            "hide_completed": cfg.hide_completed,
            "language": cfg.language,
            "merge_output_dir": cfg.merge_output_dir,
            "merge_container": cfg.merge_container,
            "merge_mode": cfg.merge_mode,
            "merge_quality": cfg.merge_quality,
            "merge_chapters": cfg.merge_chapters,
            "merge_auto_hide_sources": cfg.merge_auto_hide_sources,
            "ffmpeg_path": cfg.ffmpeg_path,
            "kinopoisk_api_key": cfg.kinopoisk_api_key,
            "covers_output_dir": cfg.covers_output_dir or str(app_paths.covers_dir),
        }

    auth_cache: dict[str, Any] = {"ts": 0.0, "val": None}

    def get_auth_status_cached(force: bool = False) -> dict[str, Any]:
        now = time.monotonic()
        if not force and auth_cache["val"] is not None and (now - auth_cache["ts"]) < 3.0:
            return auth_cache["val"]
        val = app_auth.status(fetch_channel=False)
        auth_cache["val"] = val
        auth_cache["ts"] = now
        return val

    def build_snapshot() -> dict[str, Any]:
        cfg = app_config.get()
        return {
            "desktop_mode": bool(app.state.desktop_mode),
            "config": serialize_config(cfg),
            "auth": get_auth_status_cached(force=False),
            "quota": app_db.get_quota_info(),
            "stats": app_db.get_stats(),
            "live": app_manager.live_state(),
            "merge": app_merger.live_state(),
            "thumbs": app_thumbs.live_state(),
            "events": app_db.recent_events(30),
        }

    def enrich_videos(
        rows: list[dict[str, Any]], root: Path | None = None
    ) -> list[dict[str, Any]]:
        merge_job_ids = [
            int(r["merge_job_id"]) for r in rows if r.get("merge_job_id")
        ]
        video_ids = [int(r["id"]) for r in rows if r.get("id") is not None]
        merge_map = app_db.get_merge_info_for_videos(merge_job_ids)
        merged_into_map = app_db.get_merged_into_map(video_ids)
        enriched: list[dict[str, Any]] = []
        for row in rows:
            p = Path(row["path"])
            exists = row.get("exists_on_disk")
            if exists is None:
                exists = p.exists() if not row.get("local_deleted") else False
            out = dict(row)
            out["exists_on_disk"] = bool(exists)
            out["hidden"] = bool(out.get("hidden"))
            out.setdefault("is_recording", False)
            if "rel_path" not in out:
                if root is not None:
                    try:
                        out["rel_path"] = str(p.relative_to(root))
                    except ValueError:
                        out["rel_path"] = row["filename"]
                else:
                    out["rel_path"] = row["filename"]
            if out.get("media_info_json"):
                try:
                    out["media_info"] = json.loads(out["media_info_json"])
                except (ValueError, TypeError):
                    out["media_info"] = None
            else:
                out["media_info"] = None
            out.pop("media_info_json", None)
            out["compat"] = compute_compat_signature(out["media_info"])

            mjid = out.get("merge_job_id")
            if mjid and int(mjid) in merge_map:
                out["merge_info"] = merge_map[int(mjid)]
            else:
                out["merge_info"] = None
            out["merged_into"] = merged_into_map.get(int(out["id"])) if out.get("id") is not None else None
            enriched.append(out)
        return enriched

    @app.get("/")
    async def index() -> FileResponse:
        return FileResponse(STATIC_DIR / "index.html")

    @app.get("/api/state")
    async def get_state() -> dict[str, Any]:
        return await asyncio.to_thread(build_snapshot)

    def _path_in_folder(path_str: str, root: Path, recursive: bool) -> bool:
        norm_p = os.path.normcase(path_str)
        norm_root = os.path.normcase(str(root))
        prefix = norm_root if norm_root.endswith(os.sep) else norm_root + os.sep
        if not norm_p.startswith(prefix):
            return False
        if not recursive:
            rel = norm_p[len(prefix) :]
            return os.sep not in rel and "/" not in rel
        return True

    @app.get("/api/videos")
    async def get_videos() -> dict[str, Any]:
        def _load() -> tuple[str, list[dict[str, Any]]]:
            cfg = app_config.get()
            root = Path(cfg.watch_folder).expanduser().resolve() if cfg.watch_folder else None
            all_rows = app_db.list_videos()
            filtered: list[dict[str, Any]] = []
            for row in all_rows:
                status = row.get("status")
                is_active_upload = status in (STATUS_QUEUED, STATUS_UPLOADING)
                if root is not None and not is_active_upload:
                    if not _path_in_folder(row["path"], root, bool(cfg.recursive_scan)):
                        continue
                exists = (
                    Path(row["path"]).exists()
                    if not row.get("local_deleted")
                    else False
                )
                # Hide moved/missing unuploaded files (including moved merges) instead of showing dead cards.
                if not exists and status == STATUS_NEW:
                    continue
                item = dict(row)
                item["exists_on_disk"] = exists
                filtered.append(item)

            rows = enrich_videos(filtered, root)
            app_merger.schedule_catalog_probe(rows)
            return cfg.watch_folder, rows

        folder, rows = await asyncio.to_thread(_load)
        return {"folder": folder, "videos": rows}

    @app.post("/api/videos/probe")
    async def post_probe_videos(force: bool = False) -> dict[str, Any]:
        probe = await asyncio.to_thread(app_merger.schedule_catalog_probe, force=force)
        return {"probe": probe}

    @app.post("/api/scan")
    async def post_scan(req: ScanRequest) -> dict[str, Any]:
        cfg = app_config.get()
        folder_str = (req.folder if req.folder is not None else cfg.watch_folder).strip()
        if not folder_str:
            raise HTTPException(status_code=400, detail="Укажи путь к папке с видео.")
        recursive = req.recursive if req.recursive is not None else cfg.recursive_scan
        try:
            videos = await asyncio.to_thread(
                scan_folder, Path(folder_str), app_db, recursive
            )
        except (FileNotFoundError, NotADirectoryError) as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc

        resolved_folder = str(Path(folder_str).expanduser().resolve())
        app_config.update(watch_folder=resolved_folder, recursive_scan=recursive)
        app_db.log_event(
            "info",
            f"Просканирована папка: {resolved_folder} (файлов: {len(videos)})",
        )
        root = Path(resolved_folder)
        enriched = await asyncio.to_thread(enrich_videos, videos, root)
        await asyncio.to_thread(app_merger.schedule_catalog_probe, enriched)
        return {"folder": resolved_folder, "videos": enriched}

    @app.post("/api/pick-folder")
    async def post_pick_folder(req: PickFolderRequest | None = None) -> dict[str, str]:
        cfg = app_config.get()
        initial = (req.initial_dir if req and req.initial_dir else cfg.watch_folder) or ""
        try:
            chosen = await asyncio.to_thread(folder_picker, initial)
        except RuntimeError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc
        return {"folder": chosen}

    @app.post("/api/pick-files")
    async def post_pick_files(req: PickFilesRequest | None = None) -> dict[str, list[str]]:
        cfg = app_config.get()
        initial = (req.initial_dir if req and req.initial_dir else cfg.watch_folder) or ""
        try:
            chosen = await asyncio.to_thread(files_picker, initial)
        except RuntimeError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc
        return {"files": chosen}

    @app.post("/api/open-external")
    async def post_open_external(req: OpenExternalRequest) -> dict[str, Any]:
        parsed = urlparse(req.url.strip())
        if parsed.scheme not in ("http", "https"):
            raise HTTPException(status_code=400, detail="Разрешены только http/https ссылки.")
        await asyncio.to_thread(webbrowser.open, req.url.strip())
        return {"ok": True}

    @app.post("/api/config")
    async def post_config(req: ConfigUpdateRequest) -> dict[str, Any]:
        ffmpeg_changed = req.ffmpeg_path is not None
        updated = app_config.update(
            watch_folder=req.watch_folder,
            max_concurrent=req.max_concurrent,
            chunk_size_mb=req.chunk_size_mb,
            privacy_status=req.privacy_status,
            default_description=req.default_description,
            default_tags=req.default_tags,
            recursive_scan=req.recursive_scan,
            hide_completed=req.hide_completed,
            language=req.language,
            merge_output_dir=req.merge_output_dir,
            merge_container=req.merge_container,
            merge_mode=req.merge_mode,
            merge_quality=req.merge_quality,
            merge_chapters=req.merge_chapters,
            merge_auto_hide_sources=req.merge_auto_hide_sources,
            ffmpeg_path=req.ffmpeg_path,
            kinopoisk_api_key=req.kinopoisk_api_key,
            covers_output_dir=req.covers_output_dir,
        )
        if ffmpeg_changed:
            await asyncio.to_thread(app_merger.get_capabilities, True)
            app_merger.schedule_catalog_probe()
        app_manager.notify_config_changed()
        return serialize_config(updated)

    @app.post("/api/auth/login")
    async def post_auth_login() -> dict[str, Any]:
        try:
            status = await asyncio.to_thread(app_auth.login_interactive)
        except AuthError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc
        except Exception as exc:
            raise HTTPException(status_code=500, detail=f"Ошибка входа: {exc}") from exc
        app_db.log_event("success", "Выполнен вход в Google-аккаунт.")
        auth_cache["val"] = status
        auth_cache["ts"] = time.monotonic()
        app_manager.notify_config_changed()
        return status

    @app.post("/api/auth/logout")
    async def post_auth_logout() -> dict[str, Any]:
        app_manager.pause_all()
        app_auth.logout()
        app_db.log_event("info", "Выход из Google-аккаунта.")
        st = app_auth.status()
        auth_cache["val"] = st
        auth_cache["ts"] = time.monotonic()
        return st

    @app.post("/api/queue")
    async def post_queue(req: QueueRequest) -> dict[str, Any]:
        auth_st = app_auth.status(fetch_channel=False)
        if not auth_st["authenticated"]:
            raise HTTPException(
                status_code=401,
                detail="Сначала войди в Google-аккаунт в верхней панели.",
            )
        queued = app_manager.enqueue(req.video_ids, privacy_status=req.privacy_status)
        return {"queued": queued}

    @app.post("/api/videos/{video_id}/pause")
    async def post_pause_video(video_id: int) -> dict[str, Any]:
        ok = app_manager.pause_video(video_id)
        return {"paused": ok}

    @app.post("/api/videos/{video_id}/hide")
    async def post_hide_video(video_id: int, req: HideRequest) -> dict[str, Any]:
        ok = app_db.set_video_hidden(video_id, req.hidden)
        if not ok:
            raise HTTPException(status_code=404, detail="Видео не найдено.")
        app_manager.notify_config_changed()
        return {"id": video_id, "hidden": req.hidden}

    @app.post("/api/videos/hide-completed")
    async def post_hide_completed() -> dict[str, Any]:
        count = app_db.hide_completed_videos()
        if count > 0:
            app_db.log_event("info", f"Скрыто завершённых/удалённых видео: {count}")
        app_manager.notify_config_changed()
        return {"hidden_count": count}

    @app.post("/api/videos/hide-batch")
    async def post_hide_batch(req: HideBatchRequest) -> dict[str, Any]:
        count = app_db.set_videos_hidden(req.video_ids, req.hidden)
        if count > 0:
            action = "Скрыто" if req.hidden else "Возвращено"
            app_db.log_event("info", f"{action} видео: {count}")
        app_manager.notify_config_changed()
        return {"updated": count, "hidden": req.hidden}

    @app.post("/api/videos/prune-missing")
    async def post_prune_missing() -> dict[str, Any]:
        pruned = await asyncio.to_thread(app_db.prune_missing_new_videos)
        if pruned > 0:
            app_db.log_event("info", f"Очищено пропавших записей из каталога: {pruned}")
        app_manager.notify_config_changed()
        return {"pruned": pruned}

    @app.post("/api/cache/clear-thumbs")
    async def post_clear_thumbs() -> dict[str, Any]:
        cleared = await asyncio.to_thread(app_thumbs.clear)
        if cleared > 0:
            app_db.log_event("info", f"Очищен кэш превью: {cleared} файлов")
        return {"cleared": cleared}

    @app.get("/api/videos/{video_id}/thumb")
    async def get_video_thumb(video_id: int) -> FileResponse:
        row = app_db.get_video(video_id)
        if not row or row.get("local_deleted"):
            raise HTTPException(status_code=404, detail="Превью недоступно.")
        thumb_path = await asyncio.to_thread(
            app_thumbs.get_or_generate,
            Path(row["path"]),
            duration_sec=row.get("duration_sec"),
        )
        if thumb_path is None or not thumb_path.is_file():
            raise HTTPException(status_code=404, detail="Не удалось получить превью.")
        return FileResponse(
            thumb_path,
            media_type="image/jpeg",
            headers={"Cache-Control": "public, max-age=604800"},
        )

    @app.post("/api/videos/{video_id}/open")
    async def post_open_video(video_id: int) -> dict[str, bool]:
        row = app_db.get_video(video_id)
        if not row:
            raise HTTPException(status_code=404, detail="Видео не найдено.")
        try:
            await asyncio.to_thread(open_in_system_player, Path(row["path"]))
        except FileNotFoundError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc
        except Exception as exc:
            raise HTTPException(
                status_code=500, detail=f"Не удалось открыть видео: {exc}"
            ) from exc
        return {"ok": True}

    @app.post("/api/videos/{video_id}/reveal")
    async def post_reveal_video(video_id: int) -> dict[str, bool]:
        row = app_db.get_video(video_id)
        if not row:
            raise HTTPException(status_code=404, detail="Видео не найдено.")
        try:
            await asyncio.to_thread(reveal_in_file_manager, Path(row["path"]))
        except FileNotFoundError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc
        except Exception as exc:
            raise HTTPException(
                status_code=500, detail=f"Не удалось открыть папку: {exc}"
            ) from exc
        return {"ok": True}

    @app.post("/api/videos/{video_id}/title")
    async def post_update_title(video_id: int, req: TitleUpdateRequest) -> dict[str, Any]:
        cleaned = sanitize_title(req.title)
        ok = app_db.update_title(video_id, cleaned)
        if not ok:
            raise HTTPException(status_code=404, detail="Видео не найдено.")
        return {"id": video_id, "title": cleaned}

    @app.post("/api/videos/{video_id}/metadata")
    async def post_update_metadata(
        video_id: int, req: MetadataUpdateRequest
    ) -> dict[str, Any]:
        cleaned_title = sanitize_title(req.title) if req.title is not None else None
        cleaned_desc = (
            req.description.replace("<", "").replace(">", "").strip()[:5000]
            if req.description is not None
            else None
        )
        cleaned_tags = (
            req.tags.replace("<", "").replace(">", "").strip()[:500]
            if req.tags is not None
            else None
        )
        updated = app_db.update_metadata(
            video_id,
            title=cleaned_title,
            description=cleaned_desc,
            tags=cleaned_tags,
        )
        if not updated:
            raise HTTPException(status_code=404, detail="Видео не найдено.")
        return updated

    @app.post("/api/videos/delete-batch")
    async def post_delete_batch(req: DeleteBatchRequest) -> dict[str, Any]:
        if not req.video_ids:
            raise HTTPException(status_code=400, detail="Не выбраны видео для удаления.")
        return await asyncio.to_thread(app_manager.delete_videos, req.video_ids)

    @app.post("/api/videos/{video_id}/delete-local")
    async def post_delete_local(video_id: int) -> dict[str, Any]:
        try:
            result = await asyncio.to_thread(app_manager.delete_local_file, video_id)
        except LookupError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc
        except ValueError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc
        except OSError as exc:
            raise HTTPException(
                status_code=500, detail=f"Не удалось удалить файл: {exc}"
            ) from exc
        return result

    @app.post("/api/videos/{video_id}/delete-sources")
    async def post_delete_sources(
        video_id: int, req: DeleteSourcesRequest | None = None
    ) -> dict[str, Any]:
        part_ids = req.part_ids if req else None
        try:
            result = await asyncio.to_thread(
                app_merger.delete_merge_sources, video_id, part_ids
            )
        except LookupError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc
        except ValueError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc
        except OSError as exc:
            raise HTTPException(
                status_code=500, detail=f"Не удалось удалить исходники: {exc}"
            ) from exc
        return result

    @app.post("/api/pause-all")
    async def post_pause_all() -> dict[str, Any]:
        app_manager.pause_all()
        return {"ok": True}

    @app.post("/api/resume-all")
    async def post_resume_all() -> dict[str, Any]:
        app_manager.resume_all()
        return {"ok": True}

    # --- Video Merger API ---

    @app.get("/api/merge/status")
    async def get_merge_status(refresh: bool = False) -> dict[str, Any]:
        if refresh:
            await asyncio.to_thread(app_merger.get_capabilities, True)
        return {
            **app_merger.live_state(),
            "jobs": app_db.list_merge_jobs(20),
        }

    @app.post("/api/merge/probe")
    async def post_merge_probe(req: MergeProbeRequest) -> dict[str, Any]:
        items_payload = [item.model_dump() for item in req.items]
        try:
            return await asyncio.to_thread(
                app_merger.analyze_items,
                items_payload,
                req.container,
                req.output_dir,
            )
        except (FileNotFoundError, ValueError, RuntimeError) as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc

    @app.post("/api/merge/start")
    async def post_merge_start(req: MergeStartRequest) -> dict[str, Any]:
        items_payload = [item.model_dump() for item in req.items]
        try:
            job = await asyncio.to_thread(
                app_merger.start_merge,
                items=items_payload,
                output_dir=req.output_dir,
                output_name=req.output_name,
                title=req.title,
                mode=req.mode,
                container=req.container,
                quality=req.quality,
                add_chapters=req.add_chapters,
                auto_hide_sources=req.auto_hide_sources,
                auto_upload=req.auto_upload,
                privacy_status=req.privacy_status,
                queue_if_busy=req.queue_if_busy,
            )
            return job
        except (FileNotFoundError, ValueError, RuntimeError) as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc

    @app.post("/api/merge/batch-start")
    async def post_merge_batch_start(req: MergeBatchStartRequest) -> dict[str, Any]:
        if not req.batches:
            raise HTTPException(status_code=400, detail="Нет пакетов для запуска.")
        started: list[dict[str, Any]] = []
        errors: list[str] = []
        for idx, batch in enumerate(req.batches, start=1):
            items_payload = [item.model_dump() for item in batch.items]
            try:
                job = await asyncio.to_thread(
                    app_merger.start_merge,
                    items=items_payload,
                    output_dir=batch.output_dir,
                    output_name=batch.output_name,
                    title=batch.title,
                    mode=batch.mode,
                    container=batch.container,
                    quality=batch.quality,
                    add_chapters=batch.add_chapters,
                    auto_hide_sources=batch.auto_hide_sources,
                    auto_upload=batch.auto_upload,
                    privacy_status=batch.privacy_status,
                    queue_if_busy=True,
                )
                started.append(job)
            except (FileNotFoundError, ValueError, RuntimeError) as exc:
                errors.append(f"Пакет {idx}: {exc}")
        if not started and errors:
            raise HTTPException(status_code=400, detail="; ".join(errors))
        return {"started": started, "errors": errors}

    @app.post("/api/merge/cancel")
    async def post_merge_cancel(clear_queue: bool = False) -> dict[str, Any]:
        cancelled = app_merger.cancel_active(clear_queue=clear_queue)
        return {"cancelled": cancelled}

    @app.get("/api/merge/jobs")
    async def get_merge_jobs() -> dict[str, Any]:
        return {"jobs": app_db.list_merge_jobs(30)}

    # --- Film Studio & Cover Lab API ---

    def _decode_image_data_url(data_url: str) -> tuple[bytes, str]:
        m = re.match(
            r"^data:(image/(?:jpeg|jpg|png|webp));base64,(.+)$",
            (data_url or "").strip(),
            re.DOTALL,
        )
        if not m:
            raise HTTPException(
                status_code=400, detail="Поддерживаются только изображения PNG, JPEG или WebP."
            )
        mime = m.group(1).lower()
        ext = ".jpg" if mime in ("image/jpeg", "image/jpg") else (".webp" if mime == "image/webp" else ".png")
        try:
            raw = base64.b64decode(m.group(2), validate=True)
        except Exception as exc:
            raise HTTPException(status_code=400, detail="Некорректные данные изображения.") from exc
        if len(raw) > 20 * 1024 * 1024:
            raise HTTPException(status_code=400, detail="Размер изображения превышает 20 МБ.")
        return raw, ext

    @app.get("/api/studio/search")
    async def get_studio_search(q: str = "", page: int = 1) -> dict[str, Any]:
        cfg = app_config.get()
        try:
            result = await asyncio.to_thread(
                app_kp.search_films, q, cfg.kinopoisk_api_key, page
            )
        except KinopoiskError as exc:
            raise HTTPException(status_code=exc.status_code, detail=str(exc)) from exc
        return {
            **result,
            "has_api_key": bool(cfg.kinopoisk_api_key.strip()),
        }

    @app.get("/api/studio/film/{kp_id}")
    async def get_studio_film(kp_id: int) -> dict[str, Any]:
        cfg = app_config.get()
        try:
            film = await asyncio.to_thread(
                app_kp.get_film_details, kp_id, cfg.kinopoisk_api_key
            )
        except KinopoiskError as exc:
            raise HTTPException(status_code=exc.status_code, detail=str(exc)) from exc
        film["user_rating"] = None
        return film

    @app.get("/api/studio/image")
    async def get_studio_image(url: str = "") -> Response:
        cleaned = (url or "").strip()
        if not cleaned:
            raise HTTPException(status_code=400, detail="Не указан URL изображения.")
        if cleaned.startswith("/api/studio/local-image/"):
            fname = cleaned.split("/api/studio/local-image/", 1)[1]
            return await get_studio_local_image(fname)
        try:
            raw, mime = await asyncio.to_thread(app_kp.fetch_image_cached, cleaned)
        except KinopoiskError as exc:
            raise HTTPException(status_code=exc.status_code, detail=str(exc)) from exc
        return Response(
            content=raw,
            media_type=mime,
            headers={"Cache-Control": "public, max-age=604800"},
        )

    @app.post("/api/studio/upload-image")
    async def post_studio_upload_image(req: UploadImageRequest) -> dict[str, str]:
        raw, ext = _decode_image_data_url(req.data_url)
        uploads_dir = app_paths.cache_dir / "uploads"
        uploads_dir.mkdir(parents=True, exist_ok=True)
        digest = hashlib.sha256(raw).hexdigest()[:24]
        filename = f"custom_{digest}{ext}"
        target = uploads_dir / filename
        target.write_bytes(raw)
        return {"url": f"/api/studio/local-image/{filename}", "filename": filename}

    @app.get("/api/studio/local-image/{filename}")
    async def get_studio_local_image(filename: str) -> Response:
        safe = Path(filename).name
        if safe != filename or not re.match(r"^[a-zA-Z0-9._-]+$", safe):
            raise HTTPException(status_code=400, detail="Недопустимое имя файла.")
        uploads_dir = (app_paths.cache_dir / "uploads").resolve()
        target = (uploads_dir / safe).resolve()
        if target.parent != uploads_dir or not target.exists():
            raise HTTPException(status_code=404, detail="Изображение не найдено.")
        ext = target.suffix.lower()
        mime = "image/jpeg" if ext in (".jpg", ".jpeg") else ("image/webp" if ext == ".webp" else "image/png")
        return Response(
            content=target.read_bytes(),
            media_type=mime,
            headers={"Cache-Control": "public, max-age=604800"},
        )

    @app.post("/api/studio/export-cover")
    async def post_studio_export_cover(req: CoverExportRequest) -> dict[str, Any]:
        raw, ext = _decode_image_data_url(req.data_url)
        cfg = app_config.get()
        out_dir_str = (req.output_dir or cfg.covers_output_dir or "").strip()
        out_dir = Path(out_dir_str).expanduser() if out_dir_str else app_paths.covers_dir
        out_dir.mkdir(parents=True, exist_ok=True)

        raw_stem = (req.filename or "cover").strip()
        if raw_stem.lower().endswith((".jpg", ".jpeg", ".png", ".webp")):
            raw_stem = Path(raw_stem).stem
        stem = re.sub(r'[<>:"/\\|?*\x00-\x1f]+', "_", raw_stem)
        stem = re.sub(r"\s+", " ", stem).strip(" .")[:100] or "cover"
        out_path = out_dir / f"{stem}{ext}"
        tmp_path = out_dir / f".{stem}{ext}.tmp"
        tmp_path.write_bytes(raw)
        tmp_path.replace(out_path)

        if req.output_dir and req.output_dir.strip():
            app_config.update(covers_output_dir=str(out_dir.resolve()))

        app_db.log_event("success", f"Сохранена обложка: {out_path.name} ({len(raw) // 1024} КБ)")
        return {
            "path": str(out_path.resolve()),
            "filename": out_path.name,
            "size_bytes": len(raw),
            "yt_limit_ok": len(raw) <= 2 * 1024 * 1024,
        }

    @app.post("/api/studio/apply-to-video")
    async def post_studio_apply_to_video(req: ApplyFilmToVideoRequest) -> dict[str, Any]:
        cleaned_title = sanitize_title(req.title)
        cleaned_desc = req.description.replace("<", "").replace(">", "").strip()[:5000]
        cleaned_tags = req.tags.replace("<", "").replace(">", "").strip()[:500]
        updated = app_db.update_metadata(
            req.video_id,
            title=cleaned_title,
            description=cleaned_desc,
            tags=cleaned_tags,
        )
        if not updated:
            raise HTTPException(status_code=404, detail="Видео не найдено в каталоге.")
        app_db.log_event(
            "info",
            f"Описание фильма применено к видео: {updated['filename']}",
            video_id=req.video_id,
        )
        return {"video": updated}

    @app.post("/api/studio/reveal-file")
    async def post_studio_reveal_file(req: RevealFileRequest) -> dict[str, bool]:
        target = Path((req.path or "").strip()).expanduser()
        try:
            await asyncio.to_thread(reveal_in_file_manager, target)
        except FileNotFoundError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc
        except Exception as exc:
            raise HTTPException(status_code=500, detail=f"Не удалось открыть папку: {exc}") from exc
        return {"ok": True}

    @app.get("/api/events")
    async def sse_events(request: Request) -> StreamingResponse:
        loop = asyncio.get_running_loop()
        dirty = asyncio.Event()

        def on_change() -> None:
            loop.call_soon_threadsafe(dirty.set)

        unsub_upload = app_manager.subscribe(on_change)
        unsub_merge = app_merger.subscribe(on_change)
        unsub_thumbs = app_thumbs.subscribe(on_change)

        async def stream() -> AsyncGenerator[str, None]:
            try:
                snap = await asyncio.to_thread(build_snapshot)
                yield f"data: {json.dumps(snap, ensure_ascii=False)}\n\n"
                while True:
                    if await request.is_disconnected():
                        break
                    try:
                        await asyncio.wait_for(dirty.wait(), timeout=10.0)
                        dirty.clear()
                        # Coalesce rapid chunk/render progress updates.
                        await asyncio.sleep(0.25)
                        dirty.clear()
                    except asyncio.TimeoutError:
                        pass
                    snap = await asyncio.to_thread(build_snapshot)
                    payload = json.dumps(snap, ensure_ascii=False)
                    yield f"data: {payload}\n\n"
            finally:
                unsub_upload()
                unsub_merge()
                unsub_thumbs()

        return StreamingResponse(
            stream(),
            media_type="text/event-stream",
            headers={
                "Cache-Control": "no-cache",
                "Connection": "keep-alive",
                "X-Accel-Buffering": "no",
            },
        )

    return app
