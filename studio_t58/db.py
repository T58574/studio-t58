"""SQLite persistence for video catalog, resumable upload state, quota, and events."""

from __future__ import annotations

import json
import sqlite3
import threading
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any
from zoneinfo import ZoneInfo

PT_TZ = ZoneInfo("America/Los_Angeles")
DAILY_QUOTA_UNITS = 10_000
UPLOAD_QUOTA_COST = 1_600
MAX_UPLOADS_PER_DAY = DAILY_QUOTA_UNITS // UPLOAD_QUOTA_COST  # 6

STATUS_NEW = "new"
STATUS_QUEUED = "queued"
STATUS_UPLOADING = "uploading"
STATUS_PAUSED = "paused"
STATUS_UPLOADED = "uploaded"
STATUS_ERROR = "error"

ALL_STATUSES = (
    STATUS_NEW,
    STATUS_QUEUED,
    STATUS_UPLOADING,
    STATUS_PAUSED,
    STATUS_UPLOADED,
    STATUS_ERROR,
)

MERGE_STATUS_QUEUED = "queued"
MERGE_STATUS_RENDERING = "rendering"
MERGE_STATUS_DONE = "done"
MERGE_STATUS_FAILED = "failed"
MERGE_STATUS_CANCELLED = "cancelled"

WATCH_STATUS_WATCHED = "watched"
WATCH_STATUS_PLANNED = "planned"
WATCH_STATUS_WATCHING = "watching"
WATCH_STATUS_DROPPED = "dropped"
VALID_WATCH_STATUSES = (
    WATCH_STATUS_WATCHED,
    WATCH_STATUS_PLANNED,
    WATCH_STATUS_WATCHING,
    WATCH_STATUS_DROPPED,
)


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def current_pt_day(now: datetime | None = None) -> str:
    dt = (now or datetime.now(timezone.utc)).astimezone(PT_TZ)
    return dt.date().isoformat()


def seconds_until_pt_midnight(now: datetime | None = None) -> int:
    dt = (now or datetime.now(timezone.utc)).astimezone(PT_TZ)
    next_midnight = (dt + timedelta(days=1)).replace(
        hour=0, minute=0, second=0, microsecond=0
    )
    return max(0, int((next_midnight - dt).total_seconds()))


def _connect(db_path: Path) -> sqlite3.Connection:
    conn = sqlite3.connect(str(db_path), timeout=30)
    conn.execute("PRAGMA journal_mode=WAL")
    conn.execute("PRAGMA busy_timeout=10000")
    conn.row_factory = sqlite3.Row
    return conn


class Database:
    """Thread-safe SQLite wrapper."""

    def __init__(self, db_path: Path):
        self.db_path = Path(db_path)
        self.db_path.parent.mkdir(parents=True, exist_ok=True)
        self._lock = threading.RLock()
        self._init_schema()

    def _init_schema(self) -> None:
        with self._lock:
            conn = _connect(self.db_path)
            try:
                conn.executescript(
                    """
                    CREATE TABLE IF NOT EXISTS videos (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        path TEXT NOT NULL UNIQUE,
                        filename TEXT NOT NULL,
                        title TEXT NOT NULL,
                        description TEXT NOT NULL DEFAULT '',
                        tags TEXT NOT NULL DEFAULT '',
                        size INTEGER NOT NULL DEFAULT 0,
                        mtime REAL NOT NULL DEFAULT 0,
                        status TEXT NOT NULL DEFAULT 'new',
                        bytes_uploaded INTEGER NOT NULL DEFAULT 0,
                        upload_uri TEXT,
                        upload_uri_created_at TEXT,
                        youtube_id TEXT,
                        privacy_status TEXT NOT NULL DEFAULT 'private',
                        error TEXT,
                        local_deleted INTEGER NOT NULL DEFAULT 0,
                        created_at TEXT NOT NULL,
                        updated_at TEXT NOT NULL,
                        uploaded_at TEXT
                    );
                    CREATE INDEX IF NOT EXISTS idx_videos_status ON videos(status);
                    CREATE INDEX IF NOT EXISTS idx_videos_path ON videos(path);

                    CREATE TABLE IF NOT EXISTS daily_quota (
                        pt_day TEXT PRIMARY KEY,
                        uploads INTEGER NOT NULL DEFAULT 0,
                        units_used INTEGER NOT NULL DEFAULT 0
                    );

                    CREATE TABLE IF NOT EXISTS events (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        video_id INTEGER,
                        ts TEXT NOT NULL,
                        level TEXT NOT NULL,
                        message TEXT NOT NULL
                    );

                    CREATE TABLE IF NOT EXISTS merge_jobs (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        output_video_id INTEGER,
                        output_path TEXT NOT NULL,
                        output_filename TEXT NOT NULL,
                        title TEXT NOT NULL,
                        mode TEXT NOT NULL,
                        effective_mode TEXT,
                        container TEXT NOT NULL DEFAULT 'mkv',
                        quality TEXT NOT NULL DEFAULT 'balanced',
                        status TEXT NOT NULL DEFAULT 'queued',
                        total_duration_sec REAL NOT NULL DEFAULT 0,
                        output_size INTEGER NOT NULL DEFAULT 0,
                        add_chapters INTEGER NOT NULL DEFAULT 1,
                        auto_hide_sources INTEGER NOT NULL DEFAULT 1,
                        error TEXT,
                        created_at TEXT NOT NULL,
                        updated_at TEXT NOT NULL,
                        completed_at TEXT
                    );
                    CREATE INDEX IF NOT EXISTS idx_merge_jobs_status ON merge_jobs(status);
                    CREATE INDEX IF NOT EXISTS idx_merge_jobs_output_vid ON merge_jobs(output_video_id);

                    CREATE TABLE IF NOT EXISTS merge_parts (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        job_id INTEGER NOT NULL,
                        position INTEGER NOT NULL,
                        source_video_id INTEGER,
                        source_filename TEXT NOT NULL,
                        source_path TEXT NOT NULL,
                        source_size INTEGER NOT NULL DEFAULT 0,
                        duration_sec REAL NOT NULL DEFAULT 0,
                        start_offset_sec REAL NOT NULL DEFAULT 0,
                        chapter_title TEXT NOT NULL DEFAULT '',
                        FOREIGN KEY (job_id) REFERENCES merge_jobs(id) ON DELETE CASCADE
                    );
                    CREATE INDEX IF NOT EXISTS idx_merge_parts_job ON merge_parts(job_id, position);

                    CREATE TABLE IF NOT EXISTS films (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        kinopoisk_id INTEGER UNIQUE,
                        title_ru TEXT NOT NULL,
                        title_orig TEXT NOT NULL DEFAULT '',
                        year INTEGER,
                        film_type TEXT NOT NULL DEFAULT 'FILM',
                        directors TEXT NOT NULL DEFAULT '',
                        genres TEXT NOT NULL DEFAULT '',
                        countries TEXT NOT NULL DEFAULT '',
                        actors TEXT NOT NULL DEFAULT '',
                        duration_min INTEGER,
                        age_rating TEXT NOT NULL DEFAULT '',
                        slogan TEXT NOT NULL DEFAULT '',
                        short_description TEXT NOT NULL DEFAULT '',
                        description TEXT NOT NULL DEFAULT '',
                        rating_kp REAL,
                        rating_imdb REAL,
                        user_rating REAL,
                        watch_status TEXT NOT NULL DEFAULT 'watched',
                        watched_at TEXT NOT NULL DEFAULT '',
                        user_notes TEXT NOT NULL DEFAULT '',
                        poster_url TEXT NOT NULL DEFAULT '',
                        backdrop_url TEXT NOT NULL DEFAULT '',
                        stills_json TEXT NOT NULL DEFAULT '[]',
                        web_url TEXT NOT NULL DEFAULT '',
                        cover_settings_json TEXT NOT NULL DEFAULT '{}',
                        cover_path TEXT NOT NULL DEFAULT '',
                        linked_video_id INTEGER,
                        created_at TEXT NOT NULL,
                        updated_at TEXT NOT NULL
                    );
                    CREATE INDEX IF NOT EXISTS idx_films_status ON films(watch_status);
                    CREATE INDEX IF NOT EXISTS idx_films_kp_id ON films(kinopoisk_id);
                    """
                )
                # Lightweight schema migration for existing DBs.
                cols = {
                    row["name"]
                    for row in conn.execute("PRAGMA table_info(videos)").fetchall()
                }
                if "description" not in cols:
                    conn.execute(
                        "ALTER TABLE videos ADD COLUMN description TEXT NOT NULL DEFAULT ''"
                    )
                if "tags" not in cols:
                    conn.execute(
                        "ALTER TABLE videos ADD COLUMN tags TEXT NOT NULL DEFAULT ''"
                    )
                if "hidden" not in cols:
                    conn.execute(
                        "ALTER TABLE videos ADD COLUMN hidden INTEGER NOT NULL DEFAULT 0"
                    )
                if "duration_sec" not in cols:
                    conn.execute("ALTER TABLE videos ADD COLUMN duration_sec REAL")
                if "media_info_json" not in cols:
                    conn.execute("ALTER TABLE videos ADD COLUMN media_info_json TEXT")
                if "merge_job_id" not in cols:
                    conn.execute("ALTER TABLE videos ADD COLUMN merge_job_id INTEGER")
                conn.execute(
                    "CREATE INDEX IF NOT EXISTS idx_videos_hidden ON videos(hidden)"
                )
                conn.commit()
            finally:
                conn.close()

    def upsert_scanned_file(
        self,
        path: str,
        filename: str,
        title: str,
        size: int,
        mtime: float,
    ) -> dict[str, Any]:
        """Insert a discovered file or update metadata without clobbering upload state."""
        now = utc_now_iso()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                row = conn.execute(
                    "SELECT * FROM videos WHERE path = ?", (path,)
                ).fetchone()
                if row is None:
                    cur = conn.execute(
                        """
                        INSERT INTO videos (
                            path, filename, title, size, mtime, status,
                            created_at, updated_at
                        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                        """,
                        (path, filename, title, size, mtime, STATUS_NEW, now, now),
                    )
                    conn.commit()
                    inserted = conn.execute(
                        "SELECT * FROM videos WHERE id = ?", (cur.lastrowid,)
                    ).fetchone()
                    return dict(inserted)

                existing = dict(row)
                status = existing["status"]
                if status == STATUS_UPLOADED:
                    if existing["local_deleted"]:
                        conn.execute(
                            "UPDATE videos SET local_deleted = 0, updated_at = ? WHERE id = ?",
                            (now, existing["id"]),
                        )
                        conn.commit()
                        existing["local_deleted"] = 0
                    return existing

                # If file changed on disk while idle (new/error/paused), invalidate old upload session.
                file_changed = (
                    existing["size"] != size or abs(existing["mtime"] - mtime) > 1.0
                )
                if file_changed and status in (STATUS_NEW, STATUS_ERROR, STATUS_PAUSED):
                    conn.execute(
                        """
                        UPDATE videos
                        SET filename = ?, size = ?, mtime = ?,
                            bytes_uploaded = 0, upload_uri = NULL,
                            upload_uri_created_at = NULL, updated_at = ?
                        WHERE id = ?
                        """,
                        (filename, size, mtime, now, existing["id"]),
                    )
                    conn.commit()
                    updated = conn.execute(
                        "SELECT * FROM videos WHERE id = ?", (existing["id"],)
                    ).fetchone()
                    return dict(updated)

                return existing
            finally:
                conn.close()

    def get_video(self, video_id: int) -> dict[str, Any] | None:
        with self._lock:
            conn = _connect(self.db_path)
            try:
                row = conn.execute(
                    "SELECT * FROM videos WHERE id = ?", (video_id,)
                ).fetchone()
                return dict(row) if row else None
            finally:
                conn.close()

    def list_videos(self) -> list[dict[str, Any]]:
        with self._lock:
            conn = _connect(self.db_path)
            try:
                rows = conn.execute(
                    "SELECT * FROM videos ORDER BY mtime DESC, id DESC"
                ).fetchall()
                return [dict(r) for r in rows]
            finally:
                conn.close()

    def queue_videos(
        self, video_ids: list[int], privacy_status: str | None = None
    ) -> int:
        if not video_ids:
            return 0
        now = utc_now_iso()
        queued = 0
        with self._lock:
            conn = _connect(self.db_path)
            try:
                for vid in video_ids:
                    row = conn.execute(
                        "SELECT id, status FROM videos WHERE id = ?", (vid,)
                    ).fetchone()
                    if not row:
                        continue
                    if row["status"] not in (STATUS_NEW, STATUS_PAUSED, STATUS_ERROR):
                        continue
                    if privacy_status:
                        conn.execute(
                            """
                            UPDATE videos
                            SET status = ?, privacy_status = ?, error = NULL, updated_at = ?
                            WHERE id = ?
                            """,
                            (STATUS_QUEUED, privacy_status, now, vid),
                        )
                    else:
                        conn.execute(
                            """
                            UPDATE videos
                            SET status = ?, error = NULL, updated_at = ?
                            WHERE id = ?
                            """,
                            (STATUS_QUEUED, now, vid),
                        )
                    queued += 1
                conn.commit()
                return queued
            finally:
                conn.close()

    def unqueue_video(self, video_id: int) -> bool:
        now = utc_now_iso()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                row = conn.execute(
                    "SELECT status, bytes_uploaded FROM videos WHERE id = ?",
                    (video_id,),
                ).fetchone()
                if not row or row["status"] != STATUS_QUEUED:
                    return False
                next_status = STATUS_PAUSED if row["bytes_uploaded"] > 0 else STATUS_NEW
                conn.execute(
                    "UPDATE videos SET status = ?, updated_at = ? WHERE id = ?",
                    (next_status, now, video_id),
                )
                conn.commit()
                return True
            finally:
                conn.close()

    def dequeue_next(self) -> dict[str, Any] | None:
        """Atomically claim the next queued video and mark it uploading."""
        now = utc_now_iso()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                row = conn.execute(
                    """
                    SELECT * FROM videos
                    WHERE status = ?
                    ORDER BY updated_at ASC, id ASC
                    LIMIT 1
                    """,
                    (STATUS_QUEUED,),
                ).fetchone()
                if row is None:
                    return None
                conn.execute(
                    "UPDATE videos SET status = ?, error = NULL, updated_at = ? WHERE id = ?",
                    (STATUS_UPLOADING, now, row["id"]),
                )
                conn.commit()
                claimed = dict(row)
                claimed["status"] = STATUS_UPLOADING
                claimed["error"] = None
                claimed["updated_at"] = now
                return claimed
            finally:
                conn.close()

    def save_upload_session(self, video_id: int, upload_uri: str) -> None:
        now = utc_now_iso()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                conn.execute(
                    """
                    UPDATE videos
                    SET upload_uri = ?, upload_uri_created_at = ?, updated_at = ?
                    WHERE id = ?
                    """,
                    (upload_uri, now, now, video_id),
                )
                conn.commit()
            finally:
                conn.close()

    def update_progress(self, video_id: int, bytes_uploaded: int) -> None:
        now = utc_now_iso()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                conn.execute(
                    "UPDATE videos SET bytes_uploaded = ?, updated_at = ? WHERE id = ?",
                    (bytes_uploaded, now, video_id),
                )
                conn.commit()
            finally:
                conn.close()

    def mark_uploaded(self, video_id: int, youtube_id: str, total_size: int) -> None:
        now = utc_now_iso()
        pt_day = current_pt_day()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                conn.execute(
                    """
                    UPDATE videos
                    SET status = ?, youtube_id = ?, bytes_uploaded = ?,
                        upload_uri = NULL, upload_uri_created_at = NULL,
                        error = NULL, uploaded_at = ?, updated_at = ?
                    WHERE id = ?
                    """,
                    (STATUS_UPLOADED, youtube_id, total_size, now, now, video_id),
                )
                conn.execute(
                    """
                    INSERT INTO daily_quota (pt_day, uploads, units_used)
                    VALUES (?, 1, ?)
                    ON CONFLICT(pt_day) DO UPDATE SET
                        uploads = uploads + 1,
                        units_used = units_used + excluded.units_used
                    """,
                    (pt_day, UPLOAD_QUOTA_COST),
                )
                conn.commit()
            finally:
                conn.close()

    def mark_paused(
        self,
        video_id: int,
        bytes_uploaded: int | None = None,
        clear_session: bool = False,
        message: str | None = None,
    ) -> None:
        now = utc_now_iso()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                if clear_session:
                    conn.execute(
                        """
                        UPDATE videos
                        SET status = ?, bytes_uploaded = 0, upload_uri = NULL,
                            upload_uri_created_at = NULL, error = ?, updated_at = ?
                        WHERE id = ?
                        """,
                        (STATUS_PAUSED, message, now, video_id),
                    )
                elif bytes_uploaded is not None:
                    conn.execute(
                        """
                        UPDATE videos
                        SET status = ?, bytes_uploaded = ?, error = ?, updated_at = ?
                        WHERE id = ?
                        """,
                        (STATUS_PAUSED, bytes_uploaded, message, now, video_id),
                    )
                else:
                    conn.execute(
                        "UPDATE videos SET status = ?, error = ?, updated_at = ? WHERE id = ?",
                        (STATUS_PAUSED, message, now, video_id),
                    )
                conn.commit()
            finally:
                conn.close()

    def mark_error(
        self,
        video_id: int,
        error: str,
        clear_session: bool = False,
    ) -> None:
        now = utc_now_iso()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                if clear_session:
                    conn.execute(
                        """
                        UPDATE videos
                        SET status = ?, error = ?, bytes_uploaded = 0,
                            upload_uri = NULL, upload_uri_created_at = NULL,
                            updated_at = ?
                        WHERE id = ?
                        """,
                        (STATUS_ERROR, error, now, video_id),
                    )
                else:
                    conn.execute(
                        "UPDATE videos SET status = ?, error = ?, updated_at = ? WHERE id = ?",
                        (STATUS_ERROR, error, now, video_id),
                    )
                conn.commit()
            finally:
                conn.close()

    def requeue_from_uploading(self, video_id: int, message: str | None = None) -> None:
        """Put an uploading video back into queued (e.g., on quota pause)."""
        now = utc_now_iso()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                conn.execute(
                    "UPDATE videos SET status = ?, error = ?, updated_at = ? WHERE id = ?",
                    (STATUS_QUEUED, message, now, video_id),
                )
                conn.commit()
            finally:
                conn.close()

    def update_metadata(
        self,
        video_id: int,
        title: str | None = None,
        description: str | None = None,
        tags: str | None = None,
    ) -> dict[str, Any] | None:
        now = utc_now_iso()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                row = conn.execute(
                    "SELECT * FROM videos WHERE id = ?", (video_id,)
                ).fetchone()
                if not row:
                    return None
                new_title = title if title is not None else row["title"]
                new_desc = description if description is not None else row["description"]
                new_tags = tags if tags is not None else row["tags"]
                conn.execute(
                    """
                    UPDATE videos
                    SET title = ?, description = ?, tags = ?, updated_at = ?
                    WHERE id = ?
                    """,
                    (new_title, new_desc, new_tags, now, video_id),
                )
                conn.commit()
                updated = conn.execute(
                    "SELECT * FROM videos WHERE id = ?", (video_id,)
                ).fetchone()
                return dict(updated) if updated else None
            finally:
                conn.close()

    def update_title(self, video_id: int, title: str) -> bool:
        return self.update_metadata(video_id, title=title) is not None

    def mark_local_deleted(self, video_id: int) -> None:
        now = utc_now_iso()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                conn.execute(
                    "UPDATE videos SET local_deleted = 1, updated_at = ? WHERE id = ?",
                    (now, video_id),
                )
                conn.commit()
            finally:
                conn.close()

    def set_video_hidden(self, video_id: int, hidden: bool) -> bool:
        now = utc_now_iso()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                cur = conn.execute(
                    "UPDATE videos SET hidden = ?, updated_at = ? WHERE id = ?",
                    (1 if hidden else 0, now, video_id),
                )
                conn.commit()
                return cur.rowcount > 0
            finally:
                conn.close()

    def set_videos_hidden(self, video_ids: list[int], hidden: bool) -> int:
        if not video_ids:
            return 0
        now = utc_now_iso()
        val = 1 if hidden else 0
        with self._lock:
            conn = _connect(self.db_path)
            try:
                placeholders = ",".join("?" for _ in video_ids)
                cur = conn.execute(
                    f"UPDATE videos SET hidden = ?, updated_at = ? WHERE id IN ({placeholders})",
                    [val, now, *video_ids],
                )
                conn.commit()
                return cur.rowcount
            finally:
                conn.close()

    def hide_completed_videos(self) -> int:
        """Hide all uploaded or locally deleted videos while preserving stats."""
        now = utc_now_iso()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                cur = conn.execute(
                    """
                    UPDATE videos
                    SET hidden = 1, updated_at = ?
                    WHERE hidden = 0 AND (status = ? OR local_deleted = 1)
                    """,
                    (now, STATUS_UPLOADED),
                )
                conn.commit()
                return cur.rowcount
            finally:
                conn.close()

    def update_media_info(
        self,
        video_id: int,
        duration_sec: float | None,
        media_info: dict[str, Any],
    ) -> None:
        now = utc_now_iso()
        payload = json.dumps(media_info, ensure_ascii=False)
        with self._lock:
            conn = _connect(self.db_path)
            try:
                conn.execute(
                    """
                    UPDATE videos
                    SET duration_sec = ?, media_info_json = ?, updated_at = ?
                    WHERE id = ?
                    """,
                    (duration_sec, payload, now, video_id),
                )
                conn.commit()
            finally:
                conn.close()

    def create_merge_job(
        self,
        output_path: str,
        output_filename: str,
        title: str,
        mode: str,
        container: str,
        quality: str,
        parts: list[dict[str, Any]],
        total_duration_sec: float,
        add_chapters: bool = True,
        auto_hide_sources: bool = True,
    ) -> dict[str, Any]:
        now = utc_now_iso()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                cur = conn.execute(
                    """
                    INSERT INTO merge_jobs (
                        output_path, output_filename, title, mode, container, quality,
                        status, total_duration_sec, add_chapters, auto_hide_sources,
                        created_at, updated_at
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        output_path,
                        output_filename,
                        title,
                        mode,
                        container,
                        quality,
                        MERGE_STATUS_QUEUED,
                        float(total_duration_sec or 0.0),
                        1 if add_chapters else 0,
                        1 if auto_hide_sources else 0,
                        now,
                        now,
                    ),
                )
                job_id = int(cur.lastrowid)
                for idx, p in enumerate(parts, start=1):
                    conn.execute(
                        """
                        INSERT INTO merge_parts (
                            job_id, position, source_video_id, source_filename,
                            source_path, source_size, duration_sec,
                            start_offset_sec, chapter_title
                        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """,
                        (
                            job_id,
                            idx,
                            p.get("source_video_id"),
                            str(p["source_filename"]),
                            str(p["source_path"]),
                            int(p.get("source_size") or 0),
                            float(p.get("duration_sec") or 0.0),
                            float(p.get("start_offset_sec") or 0.0),
                            str(p.get("chapter_title") or ""),
                        ),
                    )
                conn.commit()
                return self._get_merge_job_locked(conn, job_id)
            finally:
                conn.close()

    def _get_merge_job_locked(
        self, conn: sqlite3.Connection, job_id: int
    ) -> dict[str, Any] | None:
        row = conn.execute(
            "SELECT * FROM merge_jobs WHERE id = ?", (job_id,)
        ).fetchone()
        if not row:
            return None
        job = dict(row)
        part_rows = conn.execute(
            "SELECT * FROM merge_parts WHERE job_id = ? ORDER BY position ASC",
            (job_id,),
        ).fetchall()
        job["parts"] = [dict(pr) for pr in part_rows]
        return job

    def get_merge_job(self, job_id: int) -> dict[str, Any] | None:
        with self._lock:
            conn = _connect(self.db_path)
            try:
                return self._get_merge_job_locked(conn, job_id)
            finally:
                conn.close()

    def list_merge_jobs(self, limit: int = 30) -> list[dict[str, Any]]:
        with self._lock:
            conn = _connect(self.db_path)
            try:
                rows = conn.execute(
                    "SELECT * FROM merge_jobs ORDER BY id DESC LIMIT ?", (limit,)
                ).fetchall()
                jobs = [dict(r) for r in rows]
                if not jobs:
                    return []
                job_ids = [j["id"] for j in jobs]
                placeholders = ",".join("?" for _ in job_ids)
                part_rows = conn.execute(
                    f"SELECT * FROM merge_parts WHERE job_id IN ({placeholders}) ORDER BY job_id ASC, position ASC",
                    job_ids,
                ).fetchall()
                by_job: dict[int, list[dict[str, Any]]] = {jid: [] for jid in job_ids}
                for pr in part_rows:
                    by_job[int(pr["job_id"])].append(dict(pr))
                for j in jobs:
                    j["parts"] = by_job.get(int(j["id"]), [])
                return jobs
            finally:
                conn.close()

    def update_merge_job_status(
        self,
        job_id: int,
        status: str,
        *,
        effective_mode: str | None = None,
        output_video_id: int | None = None,
        output_size: int | None = None,
        total_duration_sec: float | None = None,
        error: str | None = None,
        completed: bool = False,
    ) -> None:
        now = utc_now_iso()
        fields = ["status = ?", "updated_at = ?"]
        params: list[Any] = [status, now]
        if effective_mode is not None:
            fields.append("effective_mode = ?")
            params.append(effective_mode)
        if output_video_id is not None:
            fields.append("output_video_id = ?")
            params.append(output_video_id)
        if output_size is not None:
            fields.append("output_size = ?")
            params.append(int(output_size))
        if total_duration_sec is not None:
            fields.append("total_duration_sec = ?")
            params.append(float(total_duration_sec))
        if error is not None or status in (MERGE_STATUS_RENDERING, MERGE_STATUS_DONE):
            fields.append("error = ?")
            params.append(error)
        if completed:
            fields.append("completed_at = ?")
            params.append(now)
        params.append(job_id)
        with self._lock:
            conn = _connect(self.db_path)
            try:
                conn.execute(
                    f"UPDATE merge_jobs SET {', '.join(fields)} WHERE id = ?",
                    params,
                )
                conn.commit()
            finally:
                conn.close()

    def register_merged_video(
        self,
        job_id: int,
        path: str,
        filename: str,
        title: str,
        size: int,
        mtime: float,
        duration_sec: float | None = None,
        description: str = "",
        media_info: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        """Insert or update the final merged output video and link it to its merge job."""
        now = utc_now_iso()
        media_json = json.dumps(media_info, ensure_ascii=False) if media_info else None
        with self._lock:
            conn = _connect(self.db_path)
            try:
                existing = conn.execute(
                    "SELECT id FROM videos WHERE path = ?", (path,)
                ).fetchone()
                if existing is None:
                    cur = conn.execute(
                        """
                        INSERT INTO videos (
                            path, filename, title, description, size, mtime, status,
                            hidden, duration_sec, media_info_json, merge_job_id,
                            created_at, updated_at
                        ) VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?, ?)
                        """,
                        (
                            path,
                            filename,
                            title,
                            description,
                            size,
                            mtime,
                            STATUS_NEW,
                            duration_sec,
                            media_json,
                            job_id,
                            now,
                            now,
                        ),
                    )
                    vid_id = int(cur.lastrowid)
                else:
                    vid_id = int(existing["id"])
                    conn.execute(
                        """
                        UPDATE videos
                        SET filename = ?, title = ?, description = ?, size = ?, mtime = ?,
                            status = ?, bytes_uploaded = 0, upload_uri = NULL,
                            upload_uri_created_at = NULL, youtube_id = NULL,
                            error = NULL, local_deleted = 0, hidden = 0,
                            duration_sec = ?, media_info_json = ?, merge_job_id = ?,
                            updated_at = ?
                        WHERE id = ?
                        """,
                        (
                            filename,
                            title,
                            description,
                            size,
                            mtime,
                            STATUS_NEW,
                            duration_sec,
                            media_json,
                            job_id,
                            now,
                            vid_id,
                        ),
                    )
                conn.execute(
                    """
                    UPDATE merge_jobs
                    SET output_video_id = ?, output_size = ?, updated_at = ?
                    WHERE id = ?
                    """,
                    (vid_id, size, now, job_id),
                )
                conn.commit()
                row = conn.execute(
                    "SELECT * FROM videos WHERE id = ?", (vid_id,)
                ).fetchone()
                return dict(row)
            finally:
                conn.close()

    def get_merge_info_for_videos(
        self, merge_job_ids: list[int]
    ) -> dict[int, dict[str, Any]]:
        """Batch fetch merge jobs and parts keyed by merge_job_id."""
        unique_ids = sorted({int(jid) for jid in merge_job_ids if jid})
        if not unique_ids:
            return {}
        with self._lock:
            conn = _connect(self.db_path)
            try:
                placeholders = ",".join("?" for _ in unique_ids)
                job_rows = conn.execute(
                    f"SELECT * FROM merge_jobs WHERE id IN ({placeholders})",
                    unique_ids,
                ).fetchall()
                part_rows = conn.execute(
                    f"SELECT * FROM merge_parts WHERE job_id IN ({placeholders}) ORDER BY job_id ASC, position ASC",
                    unique_ids,
                ).fetchall()
                source_ids = sorted(
                    {
                        int(pr["source_video_id"])
                        for pr in part_rows
                        if pr["source_video_id"] is not None
                    }
                )
                source_map: dict[int, dict[str, Any]] = {}
                if source_ids:
                    s_ph = ",".join("?" for _ in source_ids)
                    for sr in conn.execute(
                        f"SELECT id, status, local_deleted, hidden, youtube_id FROM videos WHERE id IN ({s_ph})",
                        source_ids,
                    ).fetchall():
                        source_map[int(sr["id"])] = dict(sr)

                result: dict[int, dict[str, Any]] = {}
                for jr in job_rows:
                    jd = dict(jr)
                    jd["parts"] = []
                    result[int(jr["id"])] = jd
                for pr in part_rows:
                    pd = dict(pr)
                    sid = pd.get("source_video_id")
                    src = source_map.get(int(sid)) if sid is not None else None
                    p_obj = Path(pd["source_path"])
                    pd["exists_on_disk"] = p_obj.exists()
                    pd["source_status"] = src["status"] if src else None
                    pd["source_local_deleted"] = bool(src["local_deleted"]) if src else (not pd["exists_on_disk"])
                    pd["source_hidden"] = bool(src["hidden"]) if src else False
                    pd["source_youtube_id"] = src["youtube_id"] if src else None
                    jid = int(pd["job_id"])
                    if jid in result:
                        result[jid]["parts"].append(pd)
                return result
            finally:
                conn.close()

    def reset_interrupted_merges(self) -> int:
        """On startup, mark stale rendering/queued merge jobs as failed."""
        now = utc_now_iso()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                cur = conn.execute(
                    """
                    UPDATE merge_jobs
                    SET status = ?, error = ?, updated_at = ?
                    WHERE status IN (?, ?)
                    """,
                    (
                        MERGE_STATUS_FAILED,
                        "Прервано перезапуском приложения",
                        now,
                        MERGE_STATUS_RENDERING,
                        MERGE_STATUS_QUEUED,
                    ),
                )
                conn.commit()
                return cur.rowcount
            finally:
                conn.close()

    def reset_interrupted_uploads(self) -> int:
        """On startup, move any stale 'uploading' rows to 'paused' so they can resume."""
        now = utc_now_iso()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                cur = conn.execute(
                    """
                    UPDATE videos
                    SET status = ?, updated_at = ?
                    WHERE status = ?
                    """,
                    (STATUS_PAUSED, now, STATUS_UPLOADING),
                )
                conn.commit()
                return cur.rowcount
            finally:
                conn.close()

    def seconds_until_rolling_upload_slot(
        self,
        now: datetime | None = None,
        window_hours: int = 24,
        fallback_seconds: int = 3600,
    ) -> int:
        """Estimate seconds until the oldest upload in the rolling 24h window ages out.

        Falls back to `fallback_seconds` (1h) when no local uploads exist in the window
        (e.g. videos were uploaded manually in YouTube Studio).
        """
        current = (now or datetime.now(timezone.utc)).astimezone(timezone.utc)
        cutoff = (current - timedelta(hours=window_hours)).isoformat()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                row = conn.execute(
                    """
                    SELECT MIN(uploaded_at) AS oldest
                    FROM videos
                    WHERE status = ? AND uploaded_at IS NOT NULL AND uploaded_at >= ?
                    """,
                    (STATUS_UPLOADED, cutoff),
                ).fetchone()
            finally:
                conn.close()

        oldest_raw = row["oldest"] if row else None
        if not oldest_raw:
            return fallback_seconds
        try:
            oldest_dt = datetime.fromisoformat(oldest_raw).astimezone(timezone.utc)
        except ValueError:
            return fallback_seconds

        unlock_at = oldest_dt + timedelta(hours=window_hours)
        wait_sec = int((unlock_at - current).total_seconds()) + 120
        return max(300, min(window_hours * 3600 + 120, wait_sec))

    def get_quota_info(self) -> dict[str, Any]:
        pt_day = current_pt_day()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                row = conn.execute(
                    "SELECT uploads, units_used FROM daily_quota WHERE pt_day = ?",
                    (pt_day,),
                ).fetchone()
                uploads = int(row["uploads"]) if row else 0
                units_used = int(row["units_used"]) if row else 0
                return {
                    "pt_day": pt_day,
                    "uploads_today": uploads,
                    "max_uploads_per_day": MAX_UPLOADS_PER_DAY,
                    "units_used": units_used,
                    "max_units_per_day": DAILY_QUOTA_UNITS,
                    "seconds_to_reset": seconds_until_pt_midnight(),
                }
            finally:
                conn.close()

    def get_stats(self) -> dict[str, Any]:
        with self._lock:
            conn = _connect(self.db_path)
            try:
                counts = {s: 0 for s in ALL_STATUSES}
                for row in conn.execute(
                    "SELECT status, COUNT(*) AS cnt FROM videos GROUP BY status"
                ):
                    if row["status"] in counts:
                        counts[row["status"]] = int(row["cnt"])
                freed = conn.execute(
                    "SELECT COALESCE(SUM(size), 0) AS total FROM videos WHERE local_deleted = 1"
                ).fetchone()["total"]
                uploaded_bytes = conn.execute(
                    "SELECT COALESCE(SUM(size), 0) AS total FROM videos WHERE status = ?",
                    (STATUS_UPLOADED,),
                ).fetchone()["total"]
                hidden_count = conn.execute(
                    "SELECT COUNT(*) AS cnt FROM videos WHERE hidden = 1"
                ).fetchone()["cnt"]
                return {
                    "counts": counts,
                    "freed_bytes": int(freed),
                    "uploaded_bytes": int(uploaded_bytes),
                    "hidden_count": int(hidden_count),
                }
            finally:
                conn.close()

    def log_event(self, level: str, message: str, video_id: int | None = None) -> None:
        with self._lock:
            conn = _connect(self.db_path)
            try:
                conn.execute(
                    "INSERT INTO events (video_id, ts, level, message) VALUES (?, ?, ?, ?)",
                    (video_id, utc_now_iso(), level, message),
                )
                conn.commit()
            finally:
                conn.close()

    def recent_events(self, limit: int = 30) -> list[dict[str, Any]]:
        with self._lock:
            conn = _connect(self.db_path)
            try:
                rows = conn.execute(
                    "SELECT * FROM events ORDER BY id DESC LIMIT ?", (limit,)
                ).fetchall()
                return [dict(r) for r in rows]
            finally:
                conn.close()

    # --- Film Studio & Screening Journal ---

    @staticmethod
    def _deserialize_film(row: sqlite3.Row | None) -> dict[str, Any] | None:
        if row is None:
            return None
        d = dict(row)
        try:
            d["stills"] = json.loads(d.get("stills_json") or "[]")
        except (ValueError, TypeError):
            d["stills"] = []
        try:
            d["cover_settings"] = json.loads(d.get("cover_settings_json") or "{}")
        except (ValueError, TypeError):
            d["cover_settings"] = {}
        d.pop("stills_json", None)
        d.pop("cover_settings_json", None)
        return d

    def get_film(self, film_id: int) -> dict[str, Any] | None:
        with self._lock:
            conn = _connect(self.db_path)
            try:
                row = conn.execute(
                    "SELECT * FROM films WHERE id = ?", (int(film_id),)
                ).fetchone()
                return self._deserialize_film(row)
            finally:
                conn.close()

    def get_film_by_kp_id(self, kinopoisk_id: int) -> dict[str, Any] | None:
        with self._lock:
            conn = _connect(self.db_path)
            try:
                row = conn.execute(
                    "SELECT * FROM films WHERE kinopoisk_id = ?", (int(kinopoisk_id),)
                ).fetchone()
                return self._deserialize_film(row)
            finally:
                conn.close()

    def list_films(
        self, watch_status: str | None = None, search: str | None = None
    ) -> list[dict[str, Any]]:
        clauses: list[str] = []
        params: list[Any] = []
        if watch_status and watch_status in VALID_WATCH_STATUSES:
            clauses.append("watch_status = ?")
            params.append(watch_status)
        if search and search.strip():
            like = f"%{search.strip()}%"
            clauses.append(
                "(title_ru LIKE ? OR title_orig LIKE ? OR directors LIKE ? OR genres LIKE ? OR actors LIKE ?)"
            )
            params.extend([like, like, like, like, like])
        where = f"WHERE {' AND '.join(clauses)}" if clauses else ""
        with self._lock:
            conn = _connect(self.db_path)
            try:
                rows = conn.execute(
                    f"SELECT * FROM films {where} ORDER BY updated_at DESC, id DESC",
                    params,
                ).fetchall()
                return [self._deserialize_film(r) for r in rows if r is not None]
            finally:
                conn.close()

    def upsert_film(self, data: dict[str, Any]) -> dict[str, Any]:
        now = utc_now_iso()
        watch_status = str(data.get("watch_status") or WATCH_STATUS_WATCHED).strip().lower()
        if watch_status not in VALID_WATCH_STATUSES:
            watch_status = WATCH_STATUS_WATCHED

        user_rating = data.get("user_rating")
        if user_rating is not None and user_rating != "":
            try:
                user_rating = round(max(0.0, min(10.0, float(user_rating))), 1)
            except (ValueError, TypeError):
                user_rating = None
        else:
            user_rating = None

        kp_id_raw = data.get("kinopoisk_id")
        kp_id = int(kp_id_raw) if kp_id_raw is not None and str(kp_id_raw).strip() else None

        stills_json = json.dumps(data.get("stills") or [], ensure_ascii=False)
        cover_settings_json = json.dumps(
            data.get("cover_settings") or {}, ensure_ascii=False
        )

        fields = {
            "kinopoisk_id": kp_id,
            "title_ru": str(data.get("title_ru") or "").strip() or "Без названия",
            "title_orig": str(data.get("title_orig") or "").strip(),
            "year": int(data["year"]) if data.get("year") else None,
            "film_type": str(data.get("film_type") or "FILM").strip(),
            "directors": str(data.get("directors") or "").strip(),
            "genres": str(data.get("genres") or "").strip(),
            "countries": str(data.get("countries") or "").strip(),
            "actors": str(data.get("actors") or "").strip(),
            "duration_min": int(data["duration_min"]) if data.get("duration_min") else None,
            "age_rating": str(data.get("age_rating") or "").strip(),
            "slogan": str(data.get("slogan") or "").strip(),
            "short_description": str(data.get("short_description") or "").strip(),
            "description": str(data.get("description") or "").strip(),
            "rating_kp": float(data["rating_kp"]) if data.get("rating_kp") is not None else None,
            "rating_imdb": float(data["rating_imdb"]) if data.get("rating_imdb") is not None else None,
            "user_rating": user_rating,
            "watch_status": watch_status,
            "watched_at": str(data.get("watched_at") or "").strip(),
            "user_notes": str(data.get("user_notes") or "").strip(),
            "poster_url": str(data.get("poster_url") or "").strip(),
            "backdrop_url": str(data.get("backdrop_url") or "").strip(),
            "stills_json": stills_json,
            "web_url": str(data.get("web_url") or "").strip(),
            "cover_settings_json": cover_settings_json,
            "cover_path": str(data.get("cover_path") or "").strip(),
            "linked_video_id": int(data["linked_video_id"]) if data.get("linked_video_id") else None,
        }

        with self._lock:
            conn = _connect(self.db_path)
            try:
                existing_id: int | None = None
                if data.get("id"):
                    row = conn.execute(
                        "SELECT id, cover_path FROM films WHERE id = ?",
                        (int(data["id"]),),
                    ).fetchone()
                    if row:
                        existing_id = int(row["id"])
                        if not fields["cover_path"] and row["cover_path"]:
                            fields["cover_path"] = row["cover_path"]
                if existing_id is None and kp_id is not None:
                    row = conn.execute(
                        "SELECT id, cover_path FROM films WHERE kinopoisk_id = ?",
                        (kp_id,),
                    ).fetchone()
                    if row:
                        existing_id = int(row["id"])
                        if not fields["cover_path"] and row["cover_path"]:
                            fields["cover_path"] = row["cover_path"]

                if existing_id is None:
                    cols = [*fields.keys(), "created_at", "updated_at"]
                    placeholders = ",".join("?" for _ in cols)
                    cur = conn.execute(
                        f"INSERT INTO films ({', '.join(cols)}) VALUES ({placeholders})",
                        [*fields.values(), now, now],
                    )
                    film_id = int(cur.lastrowid)
                else:
                    assignments = ", ".join(f"{k} = ?" for k in fields)
                    conn.execute(
                        f"UPDATE films SET {assignments}, updated_at = ? WHERE id = ?",
                        [*fields.values(), now, existing_id],
                    )
                    film_id = existing_id
                conn.commit()
                saved = conn.execute(
                    "SELECT * FROM films WHERE id = ?", (film_id,)
                ).fetchone()
                return self._deserialize_film(saved)  # type: ignore[return-value]
            finally:
                conn.close()

    def update_film_cover_path(self, film_id: int, cover_path: str) -> bool:
        now = utc_now_iso()
        with self._lock:
            conn = _connect(self.db_path)
            try:
                cur = conn.execute(
                    "UPDATE films SET cover_path = ?, updated_at = ? WHERE id = ?",
                    (cover_path, now, int(film_id)),
                )
                conn.commit()
                return cur.rowcount > 0
            finally:
                conn.close()

    def delete_film(self, film_id: int) -> bool:
        with self._lock:
            conn = _connect(self.db_path)
            try:
                cur = conn.execute("DELETE FROM films WHERE id = ?", (int(film_id),))
                conn.commit()
                return cur.rowcount > 0
            finally:
                conn.close()

    def get_film_stats(self) -> dict[str, Any]:
        with self._lock:
            conn = _connect(self.db_path)
            try:
                counts = {s: 0 for s in VALID_WATCH_STATUSES}
                for row in conn.execute(
                    "SELECT watch_status, COUNT(*) AS cnt FROM films GROUP BY watch_status"
                ):
                    if row["watch_status"] in counts:
                        counts[row["watch_status"]] = int(row["cnt"])
                total = sum(counts.values())
                avg_row = conn.execute(
                    "SELECT AVG(user_rating) AS avg_score FROM films WHERE user_rating IS NOT NULL"
                ).fetchone()
                avg_rating = (
                    round(float(avg_row["avg_score"]), 2)
                    if avg_row and avg_row["avg_score"] is not None
                    else None
                )
                mins_row = conn.execute(
                    "SELECT COALESCE(SUM(duration_min), 0) AS mins FROM films WHERE watch_status = ?",
                    (WATCH_STATUS_WATCHED,),
                ).fetchone()
                return {
                    "total": total,
                    "counts": counts,
                    "avg_user_rating": avg_rating,
                    "watched_minutes": int(mins_row["mins"] if mins_row else 0),
                }
            finally:
                conn.close()
