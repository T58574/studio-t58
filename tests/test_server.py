"""API integration tests for scanning, queueing, and safe local file deletion."""

import os
import time

from fastapi.testclient import TestClient

from studio_t58.auth import YouTubeAuth
from studio_t58.config import AppPaths, ConfigStore
from studio_t58.db import Database
from studio_t58.manager import UploadManager
from studio_t58.server import create_app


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


def test_delete_merge_sources_allows_local_merged_and_selective_parts(tmp_path):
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
            part1_id = job["parts"][0]["id"]

            # 1. Selective deletion works even BEFORE YouTube upload when merged file exists on disk
            part_del = client.post(
                f"/api/videos/{m_row['id']}/delete-sources",
                json={"part_ids": [part1_id]},
            )
            assert part_del.status_code == 200
            assert part_del.json()["deleted_count"] == 1
            assert part_del.json()["freed_bytes"] == 300
            assert not src1.exists() and src2.exists()

            # 2. If merged file is missing on disk AND not uploaded, reject deleting remaining sources
            merged.unlink()
            blocked = client.post(f"/api/videos/{m_row['id']}/delete-sources")
            assert blocked.status_code == 400
            assert src2.exists()

            # 3. Once marked uploaded, remaining sources can be deleted safely
            db.mark_uploaded(m_row["id"], "yt_merged", 700)
            ok = client.post(f"/api/videos/{m_row['id']}/delete-sources")
            assert ok.status_code == 200
            assert ok.json()["deleted_count"] == 1
            assert ok.json()["freed_bytes"] == 400
            assert not src2.exists()

            # Composition history still lists both parts!
            vids = {v["id"]: v for v in client.get("/api/videos").json()["videos"]}
            merged_v = vids[m_row["id"]]
            assert len(merged_v["merge_info"]["parts"]) == 2
            assert merged_v["merge_info"]["parts"][0]["exists_on_disk"] is False
            assert merged_v["merge_info"]["parts"][1]["exists_on_disk"] is False
    finally:
        manager.shutdown()


def test_prune_missing_and_batch_hide_and_thumb_404(tmp_path):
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
    keep_file = videos_dir / "keep.mp4"
    ghost_file = videos_dir / "old_name.mp4"
    keep_file.write_bytes(b"x" * 100)
    ghost_file.write_bytes(b"y" * 100)
    old_t = time.time() - 600
    os.utime(keep_file, (old_t, old_t))
    os.utime(ghost_file, (old_t, old_t))

    try:
        with TestClient(app) as client:
            r = client.post("/api/scan", json={"folder": str(videos_dir)})
            assert len(r.json()["videos"]) == 2

            # Rename ghost_file outside the app -> next scan must auto-prune old_name.mp4
            renamed = videos_dir / "new_name.mp4"
            ghost_file.rename(renamed)
            r2 = client.post("/api/scan", json={"folder": str(videos_dir)})
            names = {v["filename"] for v in r2.json()["videos"]}
            assert names == {"keep.mp4", "new_name.mp4"}

            # Batch hide both videos
            ids = [v["id"] for v in r2.json()["videos"]]
            hb = client.post("/api/videos/hide-batch", json={"video_ids": ids, "hidden": True})
            assert hb.status_code == 200
            assert hb.json()["updated"] == 2
            all_v = client.get("/api/videos").json()["videos"]
            assert all(v["hidden"] is True for v in all_v)

            # Manual prune endpoint removes orphaned 'new' rows from other folders too
            orphan = db.upsert_scanned_file(
                str(tmp_path / "gone.mp4"), "gone.mp4", "gone", 50, old_t
            )
            pr = client.post("/api/videos/prune-missing")
            assert pr.status_code == 200
            assert pr.json()["pruned"] == 1
            assert db.get_video(orphan["id"]) is None

            # Non-existent video thumb returns 404 cleanly
            assert client.get(f"/api/videos/{orphan['id']}/thumb").status_code == 404

            # Clear thumbs cache endpoint works
            ct = client.post("/api/cache/clear-thumbs")
            assert ct.status_code == 200
            assert "cleared" in ct.json()
    finally:
        manager.shutdown()


def test_delete_unuploaded_and_batch_delete_with_active_guard(tmp_path):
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
    old_t = time.time() - 600

    f_single = videos_dir / "junk_single.mp4"
    f_batch_new = videos_dir / "batch_new.mp4"
    f_batch_up = videos_dir / "batch_uploaded.mp4"
    f_queued = videos_dir / "stay_queued.mp4"
    for f, payload in [
        (f_single, b"1" * 120),
        (f_batch_new, b"2" * 250),
        (f_batch_up, b"3" * 400),
        (f_queued, b"4" * 300),
    ]:
        f.write_bytes(payload)
        os.utime(f, (old_t, old_t))

    try:
        with TestClient(app) as client:
            r = client.post("/api/scan", json={"folder": str(videos_dir)})
            assert r.status_code == 200
            by_name = {v["filename"]: v for v in r.json()["videos"]}

            # 1. Single delete of unuploaded 'new' video removes file & DB row
            single_id = by_name["junk_single.mp4"]["id"]
            del_single = client.post(f"/api/videos/{single_id}/delete-local")
            assert del_single.status_code == 200
            body = del_single.json()
            assert body["freed_bytes"] == 120
            assert body["existed"] is True
            assert body["removed_from_catalog"] is True
            assert not f_single.exists()
            assert db.get_video(single_id) is None

            # 2. Prepare mixed batch: uploaded + new + queued (pause manager so queued stays queued)
            manager.pause_all()
            up_id = by_name["batch_uploaded.mp4"]["id"]
            new_id = by_name["batch_new.mp4"]["id"]
            queued_id = by_name["stay_queued.mp4"]["id"]
            db.mark_uploaded(up_id, "yt_batch_up", 400)
            db.queue_videos([queued_id])

            # Single delete of queued video must be rejected
            blocked = client.post(f"/api/videos/{queued_id}/delete-local")
            assert blocked.status_code == 400
            assert f_queued.exists()

            # Empty batch must be rejected
            empty_res = client.post("/api/videos/delete-batch", json={"video_ids": []})
            assert empty_res.status_code == 400

            # Batch delete deletes new + uploaded, skips queued with error
            batch_res = client.post(
                "/api/videos/delete-batch",
                json={"video_ids": [new_id, up_id, queued_id, new_id]},
            )
            assert batch_res.status_code == 200
            bdata = batch_res.json()
            assert bdata["deleted_count"] == 2
            assert set(bdata["deleted_ids"]) == {new_id, up_id}
            assert bdata["freed_bytes"] == 250 + 400
            assert len(bdata["errors"]) == 1
            assert "stay_queued.mp4" in bdata["errors"][0]

            assert not f_batch_new.exists()
            assert not f_batch_up.exists()
            assert f_queued.exists()
            assert db.get_video(new_id) is None
            up_row = db.get_video(up_id)
            assert up_row is not None and up_row["local_deleted"] == 1

            # 3. Missing unuploaded entry can also be deleted cleanly from catalog
            orphan = db.upsert_scanned_file(
                str(videos_dir / "missing.mp4"), "missing.mp4", "missing", 99, old_t
            )
            del_missing = client.post(f"/api/videos/{orphan['id']}/delete-local")
            assert del_missing.status_code == 200
            assert del_missing.json()["existed"] is False
            assert del_missing.json()["freed_bytes"] == 0
            assert db.get_video(orphan["id"]) is None
    finally:
        manager.shutdown()


def test_videos_api_returns_compat_signature_and_probe_endpoint(tmp_path):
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
    old_t = time.time() - 600
    f1 = videos_dir / "clip_a.mp4"
    f2 = videos_dir / "clip_b.mp4"
    f3 = videos_dir / "clip_c.mp4"
    for f in (f1, f2, f3):
        f.write_bytes(b"v" * 200)
        os.utime(f, (old_t, old_t))

    r1 = db.upsert_scanned_file(str(f1), f1.name, "clip_a", 200, old_t)
    r2 = db.upsert_scanned_file(str(f2), f2.name, "clip_b", 200, old_t)
    r3 = db.upsert_scanned_file(str(f3), f3.name, "clip_c", 200, old_t)

    db.update_media_info(
        r1["id"],
        120.0,
        {
            "video_codec": "h264",
            "width": 1920,
            "height": 1080,
            "fps": 60.0,
            "pix_fmt": "yuv420p",
            "has_audio": True,
            "audio_codec": "aac",
            "audio_sample_rate": 48000,
            "audio_channels": 2,
            "probed_size": 200,
            "probed_mtime": old_t,
        },
    )
    db.update_media_info(
        r2["id"],
        95.0,
        {
            "video_codec": "h264",
            "width": 1920,
            "height": 1080,
            "fps": 59.94,
            "pix_fmt": "yuv420p",
            "has_audio": True,
            "audio_codec": "aac",
            "audio_sample_rate": 48000,
            "audio_channels": 2,
            "probed_size": 200,
            "probed_mtime": old_t,
        },
    )
    db.update_media_info(
        r3["id"],
        60.0,
        {
            "video_codec": "hevc",
            "width": 2560,
            "height": 1440,
            "fps": 30.0,
            "pix_fmt": "yuv420p",
            "has_audio": True,
            "audio_codec": "aac",
            "audio_sample_rate": 48000,
            "audio_channels": 2,
            "probed_size": 200,
            "probed_mtime": old_t,
        },
    )

    try:
        with TestClient(app) as client:
            vids = {v["filename"]: v for v in client.get("/api/videos").json()["videos"]}
            assert vids["clip_a.mp4"]["compat"]["key"] == vids["clip_b.mp4"]["compat"]["key"]
            assert vids["clip_a.mp4"]["compat"]["key"] != vids["clip_c.mp4"]["compat"]["key"]
            assert vids["clip_a.mp4"]["compat"]["mp4_copy_ok"] is True

            probe_resp = client.post("/api/videos/probe", json={"force": False})
            assert probe_resp.status_code == 200
            assert "probe" in probe_resp.json()
            assert "running" in probe_resp.json()["probe"]
    finally:
        manager.shutdown()


def test_videos_api_exposes_merged_into_for_completed_merge_sources(tmp_path):
    from studio_t58.db import MERGE_STATUS_DONE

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

    src1 = tmp_path / "a.mp4"
    src2 = tmp_path / "b.mp4"
    solo = tmp_path / "solo.mp4"
    merged = tmp_path / "ab_merged.mkv"
    for f in (src1, src2, solo, merged):
        f.write_bytes(b"v" * 200)

    r1 = db.upsert_scanned_file(str(src1), src1.name, "a", 200, 10.0)
    r2 = db.upsert_scanned_file(str(src2), src2.name, "b", 200, 20.0)
    r_solo = db.upsert_scanned_file(str(solo), solo.name, "solo", 200, 25.0)

    job = db.create_merge_job(
        output_path=str(merged),
        output_filename=merged.name,
        title="AB Merged",
        mode="auto",
        container="mkv",
        quality="balanced",
        parts=[
            {
                "source_video_id": r1["id"],
                "source_filename": src1.name,
                "source_path": str(src1),
                "source_size": 200,
                "duration_sec": 30.0,
                "start_offset_sec": 0.0,
                "chapter_title": "A",
            },
            {
                "source_video_id": r2["id"],
                "source_filename": src2.name,
                "source_path": str(src2),
                "source_size": 200,
                "duration_sec": 40.0,
                "start_offset_sec": 30.0,
                "chapter_title": "B",
            },
        ],
        total_duration_sec=70.0,
    )
    m_row = db.register_merged_video(
        job_id=job["id"],
        path=str(merged),
        filename=merged.name,
        title="AB Merged",
        size=200,
        mtime=30.0,
        duration_sec=70.0,
    )
    db.update_merge_job_status(job["id"], MERGE_STATUS_DONE, effective_mode="copy", completed=True)

    try:
        with TestClient(app) as client:
            vids = {v["id"]: v for v in client.get("/api/videos").json()["videos"]}
            assert vids[r1["id"]]["merged_into"]["output_video_id"] == m_row["id"]
            assert vids[r2["id"]]["merged_into"]["output_filename"] == "ab_merged.mkv"
            assert vids[r_solo["id"]]["merged_into"] is None
            assert vids[m_row["id"]]["merged_into"] is None

            state_payload = client.get("/api/state").json()
            assert "last_result" in state_payload["merge"]
            assert state_payload["thumbs"] == {"active": 0, "queued": 0}
    finally:
        manager.shutdown()


def test_videos_api_scopes_to_active_folder_and_hides_moved_unuploaded_merges(tmp_path):
    from studio_t58.db import MERGE_STATUS_DONE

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

    old_t = time.time() - 600
    dir_a = tmp_path / "folder_a"
    dir_b = tmp_path / "folder_b"
    dir_a.mkdir()
    dir_b.mkdir()

    a_clip = dir_a / "a_clip.mp4"
    a_merged = dir_a / "a_merged.mkv"
    b_clip = dir_b / "b_clip.mp4"
    for f in (a_clip, a_merged, b_clip):
        f.write_bytes(b"v" * 200)
        os.utime(f, (old_t, old_t))

    r_a = db.upsert_scanned_file(str(a_clip), a_clip.name, "a_clip", 200, old_t)
    job = db.create_merge_job(
        output_path=str(a_merged),
        output_filename=a_merged.name,
        title="A Merged",
        mode="auto",
        container="mkv",
        quality="balanced",
        parts=[
            {
                "source_video_id": r_a["id"],
                "source_filename": a_clip.name,
                "source_path": str(a_clip),
                "source_size": 200,
                "duration_sec": 30.0,
                "start_offset_sec": 0.0,
                "chapter_title": "A",
            }
        ],
        total_duration_sec=30.0,
    )
    db.register_merged_video(
        job_id=job["id"],
        path=str(a_merged),
        filename=a_merged.name,
        title="A Merged",
        size=200,
        mtime=old_t,
        duration_sec=30.0,
    )
    db.update_merge_job_status(job["id"], MERGE_STATUS_DONE, effective_mode="copy", completed=True)

    try:
        with TestClient(app) as client:
            # 1. Scan folder A -> both a_clip and a_merged are visible
            r1 = client.post("/api/scan", json={"folder": str(dir_a)})
            assert {v["filename"] for v in r1.json()["videos"]} == {"a_clip.mp4", "a_merged.mkv"}

            # 2. Manually move merged file out of folder A -> no dead "file missing" card
            moved_dest = tmp_path / "elsewhere.mkv"
            a_merged.rename(moved_dest)
            r2 = client.post("/api/scan", json={"folder": str(dir_a)})
            assert {v["filename"] for v in r2.json()["videos"]} == {"a_clip.mp4"}
            assert {v["filename"] for v in client.get("/api/videos").json()["videos"]} == {"a_clip.mp4"}

            # 3. Switch to folder B -> only folder B videos appear, never folder A leftovers
            r3 = client.post("/api/scan", json={"folder": str(dir_b)})
            assert {v["filename"] for v in r3.json()["videos"]} == {"b_clip.mp4"}
            assert {v["filename"] for v in client.get("/api/videos").json()["videos"]} == {"b_clip.mp4"}
    finally:
        manager.shutdown()
