"""API integration tests for scanning, queueing, and safe local file deletion."""

import os
import time

from fastapi.testclient import TestClient

from ytexporter.auth import YouTubeAuth
from ytexporter.config import AppPaths, ConfigStore
from ytexporter.db import Database
from ytexporter.manager import UploadManager
from ytexporter.server import create_app


class FakeAuth(YouTubeAuth):
    def __init__(self, tmp_path):
        super().__init__(tmp_path / "secrets.json", tmp_path / "token.json")
        self.authed = True

    def status(self, fetch_channel: bool = False):
        return {
            "has_secrets": True,
            "authenticated": self.authed,
            "channel": {"id": "ch1", "title": "Archive Channel"} if self.authed else None,
            "error": None,
        }

    def get_access_token(self) -> str:
        return "test-token"


class FakeUploader:
    def upload(self, file_path, title, **kwargs):
        on_progress = kwargs.get("on_progress")
        size = file_path.stat().st_size
        if on_progress:
            on_progress(size, size, 10_000_000.0)
        return f"yt_{file_path.stem}"


def test_full_scan_upload_and_safe_delete_flow(tmp_path):
    paths = AppPaths.from_root(tmp_path / "app")
    cfg = ConfigStore(paths.config_file)
    db = Database(paths.db_file)
    auth = FakeAuth(tmp_path)
    manager = UploadManager(
        db=db,
        config_store=cfg,
        auth=auth,
        uploader_factory=lambda chunk_bytes: FakeUploader(),
    )
    app = create_app(paths=paths, db=db, config_store=cfg, auth=auth, manager=manager)

    videos_dir = tmp_path / "videos"
    videos_dir.mkdir()
    clip = videos_dir / "session_01.mp4"
    clip.write_bytes(b"video-bytes" * 200)
    old_t = time.time() - 600
    os.utime(clip, (old_t, old_t))

    try:
        with TestClient(app) as client:
            # 1. Scan folder
            r = client.post("/api/scan", json={"folder": str(videos_dir)})
            assert r.status_code == 200
            vids = r.json()["videos"]
            assert len(vids) == 1
            vid_id = vids[0]["id"]
            assert vids[0]["status"] == "new"

            # 2. Update metadata (title, description, tags)
            m = client.post(
                f"/api/videos/{vid_id}/metadata",
                json={
                    "title": "Session 01 Highlight",
                    "description": "Recorded in 4K60",
                    "tags": "archive, gameplay, uncut",
                },
            )
            assert m.status_code == 200
            assert m.json()["title"] == "Session 01 Highlight"
            assert m.json()["description"] == "Recorded in 4K60"
            assert m.json()["tags"] == "archive, gameplay, uncut"

            # 3. Deleting before upload must be rejected!
            del_early = client.post(f"/api/videos/{vid_id}/delete-local")
            assert del_early.status_code == 400
            assert clip.exists()

            # 3. Enqueue and wait for upload to complete
            q = client.post("/api/queue", json={"video_ids": [vid_id]})
            assert q.status_code == 200
            assert q.json()["queued"] == 1

            deadline = time.time() + 5.0
            uploaded_row = None
            while time.time() < deadline:
                v_resp = client.get("/api/videos").json()["videos"][0]
                if v_resp["status"] == "uploaded":
                    uploaded_row = v_resp
                    break
                time.sleep(0.05)

            assert uploaded_row is not None
            assert uploaded_row["youtube_id"] == "yt_session_01"

            # 4. Now deleting local file succeeds and frees disk space
            del_ok = client.post(f"/api/videos/{vid_id}/delete-local")
            assert del_ok.status_code == 200
            assert not clip.exists()
            assert del_ok.json()["freed_bytes"] == len(b"video-bytes" * 200)

            # 5. Hide completed videos without affecting stats
            hide_res = client.post("/api/videos/hide-completed")
            assert hide_res.status_code == 200
            assert hide_res.json()["hidden_count"] == 1

            v_after = client.get("/api/videos").json()["videos"][0]
            assert v_after["hidden"] is True
            st = client.get("/api/state").json()["stats"]
            assert st["uploaded_bytes"] == len(b"video-bytes" * 200)
            assert st["freed_bytes"] == len(b"video-bytes" * 200)
            assert st["hidden_count"] == 1

            # 6. Restore hidden video
            unhide_res = client.post(f"/api/videos/{vid_id}/hide", json={"hidden": False})
            assert unhide_res.status_code == 200
            assert client.get("/api/videos").json()["videos"][0]["hidden"] is False
    finally:
        manager.shutdown()


def test_delete_merge_sources_requires_uploaded_status(tmp_path):
    paths = AppPaths.from_root(tmp_path / "app")
    cfg = ConfigStore(paths.config_file)
    db = Database(paths.db_file)
    auth = FakeAuth(tmp_path)
    manager = UploadManager(
        db=db,
        config_store=cfg,
        auth=auth,
        uploader_factory=lambda chunk_bytes: FakeUploader(),
    )
    app = create_app(paths=paths, db=db, config_store=cfg, auth=auth, manager=manager)

    src1 = tmp_path / "part1.mp4"
    src2 = tmp_path / "part2.mp4"
    merged = tmp_path / "merged.mkv"
    src1.write_bytes(b"a" * 300)
    src2.write_bytes(b"b" * 400)
    merged.write_bytes(b"c" * 700)

    r1 = db.upsert_scanned_file(str(src1), src1.name, "part1", 300, 10.0)
    r2 = db.upsert_scanned_file(str(src2), src2.name, "part2", 400, 20.0)
    job = db.create_merge_job(
        output_path=str(merged),
        output_filename=merged.name,
        title="Merged Full",
        mode="auto",
        container="mkv",
        quality="balanced",
        parts=[
            {
                "source_video_id": r1["id"],
                "source_filename": src1.name,
                "source_path": str(src1),
                "source_size": 300,
                "duration_sec": 30.0,
                "start_offset_sec": 0.0,
                "chapter_title": "Part 1",
            },
            {
                "source_video_id": r2["id"],
                "source_filename": src2.name,
                "source_path": str(src2),
                "source_size": 400,
                "duration_sec": 45.0,
                "start_offset_sec": 30.0,
                "chapter_title": "Part 2",
            },
        ],
        total_duration_sec=75.0,
    )
    m_row = db.register_merged_video(
        job_id=job["id"],
        path=str(merged),
        filename=merged.name,
        title="Merged Full",
        size=700,
        mtime=30.0,
        duration_sec=75.0,
    )

    try:
        with TestClient(app) as client:
            # Must reject deleting sources before merged video is uploaded
            early = client.post(f"/api/videos/{m_row['id']}/delete-sources")
            assert early.status_code == 400
            assert src1.exists() and src2.exists()

            # Mark merged video uploaded -> now deleting sources succeeds
            db.mark_uploaded(m_row["id"], "yt_merged", 700)
            ok = client.post(f"/api/videos/{m_row['id']}/delete-sources")
            assert ok.status_code == 200
            assert ok.json()["deleted_count"] == 2
            assert ok.json()["freed_bytes"] == 700
            assert not src1.exists() and not src2.exists()

            # Composition history still lists both parts!
            vids = {v["id"]: v for v in client.get("/api/videos").json()["videos"]}
            merged_v = vids[m_row["id"]]
            assert len(merged_v["merge_info"]["parts"]) == 2
            assert merged_v["merge_info"]["parts"][0]["exists_on_disk"] is False
    finally:
        manager.shutdown()
