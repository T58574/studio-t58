"""Lazy cached video thumbnail extraction powered by FFmpeg."""

from __future__ import annotations

import hashlib
import logging
import os
import subprocess
import threading
import time
from pathlib import Path
from typing import Callable

logger = logging.getLogger("studio_t58.thumbnails")


def _subprocess_kwargs() -> dict[str, object]:
    kwargs: dict[str, object] = {}
    if os.name == "nt":
        creationflags = getattr(subprocess, "CREATE_NO_WINDOW", 0)
        if creationflags:
            kwargs["creationflags"] = creationflags
    return kwargs


class ThumbnailCache:
    """Generates and caches 16:9 JPEG video thumbnails on disk with bounded concurrency."""

    def __init__(
        self,
        cache_dir: Path,
        get_ffmpeg_bin: Callable[[], str],
        max_workers: int = 2,
    ):
        self.thumbs_dir = Path(cache_dir) / "thumbs"
        self.thumbs_dir.mkdir(parents=True, exist_ok=True)
        self._get_ffmpeg_bin = get_ffmpeg_bin
        self._sem = threading.Semaphore(max(1, max_workers))
        self._locks_guard = threading.Lock()
        self._key_locks: dict[str, tuple[threading.Lock, int]] = {}
        self._state_lock = threading.Lock()
        self._active = 0
        self._queued = 0
        self._last_notify = 0.0
        self._subscribers: set[Callable[[], None]] = set()

    def subscribe(self, callback: Callable[[], None]) -> Callable[[], None]:
        with self._state_lock:
            self._subscribers.add(callback)

        def unsubscribe() -> None:
            with self._state_lock:
                self._subscribers.discard(callback)

        return unsubscribe

    def live_state(self) -> dict[str, int]:
        with self._state_lock:
            return {"active": self._active, "queued": self._queued}

    def _notify(self, *, force: bool = False) -> None:
        now = time.monotonic()
        with self._state_lock:
            if not force and (now - self._last_notify) < 0.35:
                return
            self._last_notify = now
            subs = list(self._subscribers)
        for cb in subs:
            try:
                cb()
            except Exception:
                pass

    def _cache_path(self, video_path: Path, mtime: float, size: int) -> Path:
        digest = hashlib.sha256(
            f"{video_path}|{int(mtime)}|{size}".encode("utf-8", errors="ignore")
        ).hexdigest()[:24]
        return self.thumbs_dir / f"t_{digest}.jpg"

    def _acquire_key_lock(self, key: str) -> threading.Lock:
        with self._locks_guard:
            entry = self._key_locks.get(key)
            if entry is None:
                lock = threading.Lock()
                self._key_locks[key] = (lock, 1)
            else:
                lock, refs = entry
                self._key_locks[key] = (lock, refs + 1)
            return lock

    def _release_key_lock(self, key: str) -> None:
        with self._locks_guard:
            entry = self._key_locks.get(key)
            if entry is None:
                return
            lock, refs = entry
            if refs <= 1:
                self._key_locks.pop(key, None)
            else:
                self._key_locks[key] = (lock, refs - 1)

    def get_or_generate(
        self,
        video_path: Path,
        *,
        duration_sec: float | None = None,
    ) -> Path | None:
        """Return path to cached JPEG thumbnail, generating it via FFmpeg if needed."""
        src = Path(video_path)
        if not src.is_file():
            return None

        try:
            stat = src.stat()
        except OSError:
            return None

        out_path = self._cache_path(src, stat.st_mtime, stat.st_size)
        if out_path.is_file() and out_path.stat().st_size > 0:
            return out_path

        ffmpeg_bin = self._get_ffmpeg_bin()
        if not ffmpeg_bin:
            return None

        key_lock = self._acquire_key_lock(out_path.name)
        try:
            with key_lock:
                if out_path.is_file() and out_path.stat().st_size > 0:
                    return out_path

                with self._state_lock:
                    self._queued += 1
                    became_busy = self._queued == 1 and self._active == 0
                self._notify(force=became_busy)

                sem_acquired = False
                try:
                    self._sem.acquire()
                    sem_acquired = True
                    with self._state_lock:
                        self._queued = max(0, self._queued - 1)
                        self._active += 1
                    self._notify()

                    if out_path.is_file() and out_path.stat().st_size > 0:
                        return out_path

                    self.thumbs_dir.mkdir(parents=True, exist_ok=True)
                    seek_sec = 2.0
                    if duration_sec and duration_sec > 0:
                        seek_sec = min(max(duration_sec * 0.12, 1.5), 30.0)
                        if duration_sec < 3.0:
                            seek_sec = max(0.0, duration_sec * 0.25)

                    tmp_path = out_path.with_suffix(".tmp.jpg")
                    attempts = [seek_sec, 0.0] if seek_sec > 0 else [0.0]
                    for ss in attempts:
                        try:
                            cmd = [
                                ffmpeg_bin,
                                "-hide_banner",
                                "-loglevel",
                                "error",
                                "-threads",
                                "1",
                                "-y",
                                "-ss",
                                f"{ss:.2f}",
                                "-i",
                                str(src),
                                "-frames:v",
                                "1",
                                "-vf",
                                "scale='min(480,iw)':-2",
                                "-q:v",
                                "4",
                                str(tmp_path),
                            ]
                            res = subprocess.run(
                                cmd,
                                capture_output=True,
                                timeout=12,
                                **_subprocess_kwargs(),
                            )
                            if res.returncode == 0 and tmp_path.is_file() and tmp_path.stat().st_size > 0:
                                tmp_path.replace(out_path)
                                return out_path
                        except Exception as exc:
                            logger.debug("Thumbnail extraction failed for %s: %s", src.name, exc)
                        finally:
                            if tmp_path.exists():
                                try:
                                    tmp_path.unlink()
                                except OSError:
                                    pass
                finally:
                    with self._state_lock:
                        if sem_acquired:
                            self._active = max(0, self._active - 1)
                        else:
                            self._queued = max(0, self._queued - 1)
                        became_idle = self._active == 0 and self._queued == 0
                    if sem_acquired:
                        self._sem.release()
                    self._notify(force=became_idle)
        finally:
            self._release_key_lock(out_path.name)
        return None

    def clear(self) -> int:
        """Delete all cached thumbnails and return how many files were removed."""
        removed = 0
        if not self.thumbs_dir.exists():
            return 0
        for p in self.thumbs_dir.glob("*.jpg"):
            try:
                p.unlink()
                removed += 1
            except OSError:
                pass
        return removed
