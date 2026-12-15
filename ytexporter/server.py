"""FastAPI web server for the local YTExporter dashboard and desktop app."""

from __future__ import annotations

import asyncio
import json
import logging
import webbrowser
from collections.abc import AsyncGenerator, Callable
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import FileResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from ytexporter.auth import AuthError, YouTubeAuth
from ytexporter.config import AppPaths, ConfigStore
from ytexporter.db import Database
from ytexporter.manager import UploadManager
from ytexporter.merger import MergeManager
from ytexporter.scanner import VIDEO_EXTENSIONS, sanitize_title, scan_folder

logger = logging.getLogger("ytexporter.server")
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
    pick_folder_fn: Callable[[str], str] | None = None,
    pick_files_fn: Callable[[str], list[str]] | None = None,
    desktop_mode: bool = False,
) -> FastAPI:
    app_paths = paths or AppPaths.from_root(Path(__file__).resolve().parent.parent)
    app_config = config_store or ConfigStore(app_paths.config_file)
    app_db = db or Database(app_paths.db_file)
    app_auth = auth or YouTubeAuth(app_paths.client_secrets, app_paths.token_file)
    app_manager = manager or UploadManager(app_db, app_config, app_auth)
    app_merger = merger or MergeManager(
        app_db, app_config, app_root=app_paths.root
    )

    folder_picker = pick_folder_fn or _pick_folder_native
    files_picker = pick_files_fn or _pick_files_native

    app = FastAPI(title="YTExporter", version="3.0.0")
    app.state.paths = app_paths
    app.state.config_store = app_config
    app.state.db = app_db
    app.state.auth = app_auth
    app.state.manager = app_manager
    app.state.merger = app_merger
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
        }

    def build_snapshot() -> dict[str, Any]:
        cfg = app_config.get()
        return {
            "desktop_mode": bool(app.state.desktop_mode),
            "config": serialize_config(cfg),
            "auth": app_auth.status(fetch_channel=False),
            "quota": app_db.get_quota_info(),
            "stats": app_db.get_stats(),
            "live": app_manager.live_state(),
            "merge": app_merger.live_state(),
            "events": app_db.recent_events(30),
        }

    def enrich_videos(
        rows: list[dict[str, Any]], root: Path | None = None
    ) -> list[dict[str, Any]]:
        merge_job_ids = [
            int(r["merge_job_id"]) for r in rows if r.get("merge_job_id")
        ]
        merge_map = app_db.get_merge_info_for_videos(merge_job_ids)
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

            mjid = out.get("merge_job_id")
            if mjid and int(mjid) in merge_map:
                out["merge_info"] = merge_map[int(mjid)]
            else:
                out["merge_info"] = None
            enriched.append(out)
        return enriched

    @app.get("/")
    async def index() -> FileResponse:
        return FileResponse(STATIC_DIR / "index.html")

    @app.get("/api/state")
    async def get_state() -> dict[str, Any]:
        return build_snapshot()

    @app.get("/api/videos")
    async def get_videos() -> dict[str, Any]:
        cfg = app_config.get()
        root = Path(cfg.watch_folder).expanduser().resolve() if cfg.watch_folder else None
        rows = enrich_videos(app_db.list_videos(), root)
        return {"folder": cfg.watch_folder, "videos": rows}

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
        return {"folder": resolved_folder, "videos": enrich_videos(videos, root)}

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
        )
        if ffmpeg_changed:
            await asyncio.to_thread(app_merger.get_capabilities, True)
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
        app_manager.notify_config_changed()
        return status

    @app.post("/api/auth/logout")
    async def post_auth_logout() -> dict[str, Any]:
        app_manager.pause_all()
        app_auth.logout()
        app_db.log_event("info", "Выход из Google-аккаунта.")
        return app_auth.status()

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
    async def post_delete_sources(video_id: int) -> dict[str, Any]:
        try:
            result = await asyncio.to_thread(app_merger.delete_merge_sources, video_id)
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
            )
            return job
        except (FileNotFoundError, ValueError, RuntimeError) as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc

    @app.post("/api/merge/cancel")
    async def post_merge_cancel() -> dict[str, Any]:
        cancelled = app_merger.cancel_active()
        return {"cancelled": cancelled}

    @app.get("/api/merge/jobs")
    async def get_merge_jobs() -> dict[str, Any]:
        return {"jobs": app_db.list_merge_jobs(30)}

    @app.get("/api/events")
    async def sse_events(request: Request) -> StreamingResponse:
        loop = asyncio.get_running_loop()
        dirty = asyncio.Event()

        def on_change() -> None:
            loop.call_soon_threadsafe(dirty.set)

        unsub_upload = app_manager.subscribe(on_change)
        unsub_merge = app_merger.subscribe(on_change)

        async def stream() -> AsyncGenerator[str, None]:
            try:
                yield f"data: {json.dumps(build_snapshot(), ensure_ascii=False)}\n\n"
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
                    payload = json.dumps(build_snapshot(), ensure_ascii=False)
                    yield f"data: {payload}\n\n"
            finally:
                unsub_upload()
                unsub_merge()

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
