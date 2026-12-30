"""Tests for FFmpeg/AMF video merger logic, compatibility analysis, chapters, and lineage."""

from pathlib import Path

from studio_t58.config import ConfigStore
from studio_t58.db import (
    MERGE_STATUS_DONE,
    STATUS_UPLOADED,
    Database,
)
from studio_t58.merger import (
    FFmpegCapabilities,
    MergeManager,
    analyze_merge_compatibility,
    build_ffmpeg_command,
    build_ffmetadata_chapters,
    build_youtube_chapters_text,
    compute_compat_signature,
    sanitize_filename,
)


def _sample_clip(
    name: str = "part1.mp4",
    *,
    video_codec: str = "h264",
    width: int = 2560,
    height: int = 1440,
    fps: float = 60.0,
    pix_fmt: str = "yuv420p",
    has_audio: bool = True,
    audio_codec: str = "aac",
    audio_sample_rate: int = 48000,
    audio_channels: int = 2,
    duration_sec: float = 1200.0,
    size: int = 1_000_000_000,
    start_offset_sec: float = 0.0,
) -> dict:
    return {
        "source_filename": name,
        "source_path": f"/videos/{name}",
        "source_size": size,
        "size": size,
        "video_codec": video_codec,
        "width": width,
        "height": height,
        "fps": fps,
        "pix_fmt": pix_fmt,
        "has_audio": has_audio,
        "audio_codec": audio_codec,
        "audio_sample_rate": audio_sample_rate,
        "audio_channels": audio_channels,
        "duration_sec": duration_sec,
        "start_offset_sec": start_offset_sec,
        "chapter_title": Path(name).stem,
    }


def test_compatibility_allows_lossless_copy_for_matching_clips():
    caps = FFmpegCapabilities(available=True, encoders=["av1_amf", "hevc_amf"], has_av1_amf=True)
    clips = [
        _sample_clip("c1.mp4", duration_sec=600.0),
        _sample_clip("c2.mp4", duration_sec=900.0, start_offset_sec=600.0),
    ]
    res = analyze_merge_compatibility(clips, container="mkv", caps=caps)
    assert res["can_stream_copy"] is True
    assert res["copy_blockers"] == []
    assert res["recommended_mode"] == "copy"
    assert res["total_duration_sec"] == 1500.0


def test_compatibility_detects_mismatched_resolution_and_recommends_av1_amf():
    caps = FFmpegCapabilities(available=True, encoders=["av1_amf", "hevc_amf"], has_av1_amf=True)
    clips = [
        _sample_clip("c1.mp4", width=1920, height=1080),
        _sample_clip("c2.mp4", width=2560, height=1440),
    ]
    res = analyze_merge_compatibility(clips, container="mkv", caps=caps)
    assert res["can_stream_copy"] is False
    assert any("разрешения" in b.lower() for b in res["copy_blockers"])
    assert res["recommended_mode"] == "av1_amf"
    assert res["target_width"] == 2560
    assert res["target_height"] == 1440


def test_compatibility_warns_on_youtube_12h_limit():
    clips = [
        _sample_clip("long1.mp4", duration_sec=25000.0),
        _sample_clip("long2.mp4", duration_sec=25000.0),
    ]
    res = analyze_merge_compatibility(clips, container="mkv")
    assert any("12 часов" in w for w in res["warnings"])


def test_youtube_chapters_and_ffmetadata_generation():
    parts = [
        _sample_clip("Intro_Clip.mp4", duration_sec=3665.0, start_offset_sec=0.0),
        _sample_clip("Boss_Fight.mp4", duration_sec=1200.0, start_offset_sec=3665.0),
    ]
    yt_text = build_youtube_chapters_text(parts, total_duration_sec=4865.0)
    assert yt_text.splitlines() == [
        "0:00:00 Intro_Clip",
        "1:01:05 Boss_Fight",
    ]

    ffmeta = build_ffmetadata_chapters(parts)
    assert ";FFMETADATA1" in ffmeta
    assert "START=0" in ffmeta
    assert "START=3665000" in ffmeta
    assert "title=Boss_Fight" in ffmeta


def test_build_ffmpeg_command_copy_vs_av1_amf(tmp_path):
    parts = [
        _sample_clip("a.mp4", duration_sec=10.0),
        _sample_clip("b.mp4", duration_sec=12.0, start_offset_sec=10.0),
    ]
    concat_f = tmp_path / "concat.txt"
    chap_f = tmp_path / "chap.ffmeta"
    out_mkv = tmp_path / "out.merging.tmp.mkv"

    copy_cmd = build_ffmpeg_command(
        ffmpeg_bin="ffmpeg",
        parts=parts,
        effective_mode="copy",
        container="mkv",
        quality="balanced",
        target_width=2560,
        target_height=1440,
        target_fps=60,
        output_temp_path=out_mkv,
        concat_file=concat_f,
        chapters_file=chap_f,
    )
    assert "-f" in copy_cmd and "concat" in copy_cmd
    assert "-c" in copy_cmd and "copy" in copy_cmd
    assert "-map_chapters" in copy_cmd

    amf_cmd = build_ffmpeg_command(
        ffmpeg_bin="ffmpeg",
        parts=parts,
        effective_mode="av1_amf",
        container="mp4",
        quality="high",
        target_width=2560,
        target_height=1440,
        target_fps=60,
        output_temp_path=tmp_path / "out.merging.tmp.mp4",
        concat_file=None,
        chapters_file=chap_f,
    )
    assert "av1_amf" in amf_cmd
    assert "-rc" in amf_cmd and "qvbr" in amf_cmd
    assert "-qvbr_quality_level" in amf_cmd and "20" in amf_cmd
    assert "-movflags" in amf_cmd and "+faststart" in amf_cmd


def test_sanitize_filename_enforces_selected_container():
    assert sanitize_filename("My:Session*1.mp4", "mkv") == "My_Session_1.mkv"
    assert sanitize_filename("Session_Full", "mp4") == "Session_Full.mp4"


def test_db_merge_lineage_persists_even_after_source_deletion(tmp_path):
    db = Database(tmp_path / "test.db")
    p1 = tmp_path / "p1.mp4"
    p2 = tmp_path / "p2.mp4"
    p1.write_bytes(b"1" * 100)
    p2.write_bytes(b"2" * 200)

    r1 = db.upsert_scanned_file(str(p1), p1.name, "p1", 100, 10.0)
    r2 = db.upsert_scanned_file(str(p2), p2.name, "p2", 200, 20.0)

    out_path = tmp_path / "big.mkv"
    out_path.write_bytes(b"3" * 300)

    job = db.create_merge_job(
        output_path=str(out_path),
        output_filename="big.mkv",
        title="Big Session",
        mode="auto",
        container="mkv",
        quality="balanced",
        parts=[
            {
                "source_video_id": r1["id"],
                "source_filename": p1.name,
                "source_path": str(p1),
                "source_size": 100,
                "duration_sec": 60.0,
                "start_offset_sec": 0.0,
                "chapter_title": "Part 1",
            },
            {
                "source_video_id": r2["id"],
                "source_filename": p2.name,
                "source_path": str(p2),
                "source_size": 200,
                "duration_sec": 90.0,
                "start_offset_sec": 60.0,
                "chapter_title": "Part 2",
            },
        ],
        total_duration_sec=150.0,
    )
    merged_row = db.register_merged_video(
        job_id=job["id"],
        path=str(out_path),
        filename="big.mkv",
        title="Big Session",
        size=300,
        mtime=30.0,
        duration_sec=150.0,
        description="00:00 Part 1\n01:00 Part 2",
    )
    db.update_merge_job_status(job["id"], MERGE_STATUS_DONE, effective_mode="copy", completed=True)

    # Delete source files from disk and hide them
    p1.unlink()
    db.mark_local_deleted(r1["id"])
    db.set_videos_hidden([r1["id"], r2["id"]], True)

    info_map = db.get_merge_info_for_videos([merged_row["merge_job_id"]])
    info = info_map[job["id"]]
    assert len(info["parts"]) == 2
    assert info["parts"][0]["source_filename"] == "p1.mp4"
    assert info["parts"][0]["exists_on_disk"] is False
    assert info["parts"][1]["exists_on_disk"] is True
    assert info["parts"][1]["start_offset_sec"] == 60.0

    # Stats must still count freed bytes even when hidden!
    db.mark_uploaded(merged_row["id"], "yt_big", 300)
    stats = db.get_stats()
    assert stats["counts"][STATUS_UPLOADED] == 1
    assert stats["freed_bytes"] == 100
    assert stats["hidden_count"] == 2


def test_compute_compat_signature_matches_and_distinguishes_streams():
    base = _sample_clip("a.mp4", video_codec="h264", width=1920, height=1080, fps=59.94)
    same = _sample_clip("b.mp4", video_codec="H264", width=1920, height=1080, fps=60.0)
    diff_fps = _sample_clip("c.mp4", video_codec="h264", width=1920, height=1080, fps=30.0)
    no_audio = _sample_clip("d.mp4", video_codec="h264", width=1920, height=1080, has_audio=False)
    mkv_only = _sample_clip(
        "e.mkv", video_codec="h264", width=1920, height=1080, audio_codec="pcm_s16le"
    )

    sig_base = compute_compat_signature(base)
    sig_same = compute_compat_signature(same)
    sig_diff_fps = compute_compat_signature(diff_fps)
    sig_no_audio = compute_compat_signature(no_audio)
    sig_mkv_only = compute_compat_signature(mkv_only)

    assert sig_base is not None and sig_same is not None
    assert sig_base["key"] == sig_same["key"]
    assert sig_base["fps_bucket"] == 60
    assert sig_base["mp4_copy_ok"] is True

    assert sig_diff_fps is not None and sig_diff_fps["key"] != sig_base["key"]
    assert sig_no_audio is not None and sig_no_audio["key"] != sig_base["key"]
    assert sig_mkv_only is not None and sig_mkv_only["mp4_copy_ok"] is False

    assert compute_compat_signature(None) is None
    assert compute_compat_signature({"video_codec": "", "width": 0, "height": 0}) is None


def test_background_catalog_probe_caches_metadata_and_skips_broken_files(tmp_path, monkeypatch):
    import os
    import time

    from studio_t58 import merger as merger_mod

    db = Database(tmp_path / "probe.db")
    cfg = ConfigStore(tmp_path / "cfg.json")

    good = tmp_path / "good.mp4"
    bad = tmp_path / "bad.mp4"
    good.write_bytes(b"g" * 128)
    bad.write_bytes(b"b" * 64)
    old_t = time.time() - 600
    os.utime(good, (old_t, old_t))
    os.utime(bad, (old_t, old_t))

    good_row = db.upsert_scanned_file(str(good), good.name, "good", 128, old_t)
    bad_row = db.upsert_scanned_file(str(bad), bad.name, "bad", 64, old_t)

    calls: list[str] = []

    def fake_probe(path, ffprobe_bin):
        calls.append(Path(path).name)
        if Path(path).name == "bad.mp4":
            raise RuntimeError("corrupt file")
        stat = Path(path).stat()
        return {
            "duration_sec": 42.5,
            "size": stat.st_size,
            "format_name": "mp4",
            "video_codec": "h264",
            "width": 1920,
            "height": 1080,
            "fps": 60.0,
            "pix_fmt": "yuv420p",
            "has_audio": True,
            "audio_codec": "aac",
            "audio_sample_rate": 48000,
            "audio_channels": 2,
            "probed_mtime": stat.st_mtime,
            "probed_size": stat.st_size,
        }

    monkeypatch.setattr(merger_mod, "probe_video", fake_probe)

    mm = MergeManager(db=db, config_store=cfg, app_root=tmp_path)
    mm._caps = FFmpegCapabilities(available=True, ffmpeg_bin="ffmpeg", ffprobe_bin="ffprobe")
    try:
        mm.schedule_catalog_probe()
        deadline = time.time() + 5.0
        while time.time() < deadline:
            if not mm.live_state()["probe"]["running"] and mm.live_state()["probe"]["revision"] > 0:
                break
            time.sleep(0.02)

        probe_state = mm.live_state()["probe"]
        assert probe_state["running"] is False
        assert probe_state["revision"] >= 1

        updated = db.get_video(good_row["id"])
        assert updated is not None
        assert updated["duration_sec"] == 42.5
        assert updated["media_info_json"] is not None
        assert db.get_video(bad_row["id"])["media_info_json"] is None

        # Second schedule should not re-probe cached good file or failed bad file
        prev_calls = len(calls)
        mm.schedule_catalog_probe()
        time.sleep(0.05)
        assert len(calls) == prev_calls
        assert "last_result" in mm.live_state()
    finally:
        mm.shutdown()


def test_get_merged_into_map_tracks_existing_and_uploaded_outputs(tmp_path):
    db = Database(tmp_path / "merged_into.db")
    s1 = tmp_path / "s1.mp4"
    s2 = tmp_path / "s2.mp4"
    s3 = tmp_path / "s3.mp4"
    out = tmp_path / "combined.mkv"
    for f in (s1, s2, s3, out):
        f.write_bytes(b"x" * 100)

    r1 = db.upsert_scanned_file(str(s1), s1.name, "s1", 100, 10.0)
    r2 = db.upsert_scanned_file(str(s2), s2.name, "s2", 100, 20.0)
    r3 = db.upsert_scanned_file(str(s3), s3.name, "s3", 100, 30.0)

    job = db.create_merge_job(
        output_path=str(out),
        output_filename=out.name,
        title="Combined",
        mode="auto",
        container="mkv",
        quality="balanced",
        parts=[
            {
                "source_video_id": r1["id"],
                "source_filename": s1.name,
                "source_path": str(s1),
                "source_size": 100,
                "duration_sec": 30.0,
                "start_offset_sec": 0.0,
                "chapter_title": "S1",
            },
            {
                "source_video_id": r2["id"],
                "source_filename": s2.name,
                "source_path": str(s2),
                "source_size": 100,
                "duration_sec": 40.0,
                "start_offset_sec": 30.0,
                "chapter_title": "S2",
            },
        ],
        total_duration_sec=70.0,
    )
    out_row = db.register_merged_video(
        job_id=job["id"],
        path=str(out),
        filename=out.name,
        title="Combined",
        size=100,
        mtime=40.0,
        duration_sec=70.0,
    )
    db.update_merge_job_status(job["id"], MERGE_STATUS_DONE, effective_mode="copy", completed=True)

    # 1. While output exists on disk, r1 and r2 map to combined.mkv; r3 and out_row do not
    m1 = db.get_merged_into_map([r1["id"], r2["id"], r3["id"], out_row["id"]])
    assert set(m1.keys()) == {r1["id"], r2["id"]}
    assert m1[r1["id"]]["output_video_id"] == out_row["id"]
    assert m1[r1["id"]]["output_filename"] == "combined.mkv"
    assert m1[r1["id"]]["effective_mode"] == "copy"

    # 2. If unuploaded merged output is deleted from disk, sources return to unmerged state
    out.unlink()
    m2 = db.get_merged_into_map([r1["id"], r2["id"]])
    assert m2 == {}

    # 3. Once output is marked uploaded, sources remain marked as merged even without local file
    db.mark_uploaded(out_row["id"], "yt_combined", 100)
    m3 = db.get_merged_into_map([r1["id"], r2["id"]])
    assert set(m3.keys()) == {r1["id"], r2["id"]}
    assert m3[r2["id"]]["output_video_id"] == out_row["id"]


def test_merge_queue_runs_sequentially_and_triggers_auto_upload(tmp_path, monkeypatch):
    import time
    import studio_t58.merger as merger_mod
    from studio_t58.config import ConfigStore
    from studio_t58.merger import FFmpegCapabilities, MergeManager

    db = Database(tmp_path / "queue.db")
    cfg = ConfigStore(tmp_path / "cfg.json")
    out_dir = tmp_path / "out"
    out_dir.mkdir()

    files = []
    rows = []
    for i in range(4):
        f = tmp_path / f"clip_{i}.mp4"
        f.write_bytes(b"v" * 2048)
        files.append(f)
        rows.append(db.upsert_scanned_file(str(f), f.name, f"Clip {i}", 2048, 100.0 + i))

    def fake_probe(path, ffprobe_bin):
        st = path.stat()
        return {
            "duration_sec": 600.0,
            "width": 2560,
            "height": 1440,
            "fps": 60.0,
            "video_codec": "hevc",
            "pix_fmt": "yuv420p",
            "has_audio": True,
            "audio_codec": "aac",
            "audio_sample_rate": 48000,
            "audio_channels": 2,
            "size": st.st_size,
            "probed_size": st.st_size,
            "probed_mtime": st.st_mtime,
        }

    class FakeProc:
        def __init__(self, out_path):
            self.stdout = iter(["out_time_us=300000000\n", "progress=end\n"])
            self.stderr = iter([])
            self._out_path = Path(out_path)
            self._rc = 0

        def wait(self):
            time.sleep(0.08)
            self._out_path.write_bytes(b"m" * 4096)
            return self._rc

        def poll(self):
            return self._rc

        def terminate(self):
            pass

    def fake_popen(cmd, **kwargs):
        return FakeProc(cmd[-1])

    monkeypatch.setattr(merger_mod, "probe_video", fake_probe)
    monkeypatch.setattr(merger_mod.subprocess, "Popen", fake_popen)

    uploaded_events = []
    mm = MergeManager(
        db=db,
        config_store=cfg,
        app_root=tmp_path,
        on_merge_complete=lambda vid, privacy: uploaded_events.append((vid, privacy)),
    )
    mm._caps = FFmpegCapabilities(
        available=True, ffmpeg_bin="ffmpeg", ffprobe_bin="ffprobe", has_libx264=True
    )
    try:
        j1 = mm.start_merge(
            items=[{"video_id": rows[0]["id"]}, {"video_id": rows[1]["id"]}],
            output_dir=str(out_dir),
            output_name="pack_1",
            mode="copy",
            container="mkv",
            auto_upload=True,
            privacy_status="unlisted",
            queue_if_busy=True,
        )
        j2 = mm.start_merge(
            items=[{"video_id": rows[2]["id"]}, {"video_id": rows[3]["id"]}],
            output_dir=str(out_dir),
            output_name="pack_2",
            mode="copy",
            container="mkv",
            auto_upload=True,
            privacy_status="private",
            queue_if_busy=True,
        )
        assert j1["id"] != j2["id"]
        assert mm.live_state()["is_rendering"] is True
        assert mm.live_state()["queued_count"] == 1

        deadline = time.time() + 5.0
        while time.time() < deadline:
            if len(uploaded_events) == 2 and not mm.live_state()["is_rendering"]:
                break
            time.sleep(0.03)

        assert mm.live_state()["is_rendering"] is False
        assert mm.live_state()["queued_count"] == 0
        assert len(uploaded_events) == 2
        assert [p for _, p in uploaded_events] == ["unlisted", "private"]
        assert db.get_merge_job(j1["id"])["status"] == MERGE_STATUS_DONE
        assert db.get_merge_job(j2["id"])["status"] == MERGE_STATUS_DONE
    finally:
        mm.shutdown()


def test_merge_queue_cancel_all(tmp_path, monkeypatch):
    import time
    import studio_t58.merger as merger_mod
    from studio_t58.config import ConfigStore
    from studio_t58.merger import FFmpegCapabilities, MergeManager

    db = Database(tmp_path / "cancel_q.db")
    cfg = ConfigStore(tmp_path / "cfg.json")
    out_dir = tmp_path / "out"
    out_dir.mkdir()

    rows = []
    for i in range(4):
        f = tmp_path / f"c_{i}.mp4"
        f.write_bytes(b"v" * 2048)
        rows.append(db.upsert_scanned_file(str(f), f.name, f"C {i}", 2048, 200.0 + i))

    monkeypatch.setattr(
        merger_mod,
        "probe_video",
        lambda path, _: {
            "duration_sec": 300.0,
            "width": 1920,
            "height": 1080,
            "fps": 60.0,
            "video_codec": "h264",
            "pix_fmt": "yuv420p",
            "has_audio": True,
            "audio_codec": "aac",
            "audio_sample_rate": 48000,
            "audio_channels": 2,
            "size": path.stat().st_size,
            "probed_size": path.stat().st_size,
            "probed_mtime": path.stat().st_mtime,
        },
    )

    class BlockingProc:
        def __init__(self):
            self._stop = False
            self.stderr = iter([])
            self.stdout = self._gen()

        def _gen(self):
            while not self._stop:
                yield "out_time_us=1000000\n"
                yield "progress=continue\n"
                time.sleep(0.05)

        def wait(self):
            return 1

        def poll(self):
            return 1 if self._stop else None

        def terminate(self):
            self._stop = True

    monkeypatch.setattr(merger_mod.subprocess, "Popen", lambda *a, **k: BlockingProc())

    mm = MergeManager(db=db, config_store=cfg, app_root=tmp_path)
    mm._caps = FFmpegCapabilities(
        available=True, ffmpeg_bin="ffmpeg", ffprobe_bin="ffprobe", has_libx264=True
    )
    try:
        j1 = mm.start_merge(
            items=[{"video_id": rows[0]["id"]}, {"video_id": rows[1]["id"]}],
            output_dir=str(out_dir),
            output_name="b1",
            mode="copy",
            queue_if_busy=True,
        )
        j2 = mm.start_merge(
            items=[{"video_id": rows[2]["id"]}, {"video_id": rows[3]["id"]}],
            output_dir=str(out_dir),
            output_name="b2",
            mode="copy",
            queue_if_busy=True,
        )
        assert mm.live_state()["queued_count"] == 1
        assert mm.cancel_active(clear_queue=True) is True

        deadline = time.time() + 3.0
        while time.time() < deadline and mm.live_state()["is_rendering"]:
            time.sleep(0.02)

        assert mm.live_state()["queued_count"] == 0
        assert db.get_merge_job(j2["id"])["status"] == "cancelled"
        assert db.get_merge_job(j1["id"])["status"] == "cancelled"
    finally:
        mm.shutdown()


def test_build_mkvmerge_and_fast_ffmpeg_flags(tmp_path):
    from studio_t58.merger import (
        build_ffmpeg_command,
        build_mkvmerge_command,
        build_ogm_chapters,
    )

    parts = [
        {
            "source_path": str(tmp_path / "a.mp4"),
            "source_filename": "a.mp4",
            "source_size": 3 * 1024**3,
            "start_offset_sec": 0.0,
            "duration_sec": 65.5,
            "chapter_title": "Part A",
        },
        {
            "source_path": str(tmp_path / "b.mp4"),
            "source_filename": "b.mp4",
            "source_size": 3 * 1024**3,
            "start_offset_sec": 65.5,
            "duration_sec": 120.0,
            "chapter_title": "Part B",
        },
    ]

    ogm = build_ogm_chapters(parts)
    assert "CHAPTER01=00:00:00.000" in ogm
    assert "CHAPTER01NAME=Part A" in ogm
    assert "CHAPTER02=00:01:05.500" in ogm

    mm_cmd = build_mkvmerge_command(
        mkvmerge_bin="mkvmerge",
        parts=parts,
        output_temp_path=tmp_path / "out.mkv",
        chapters_file=tmp_path / "chapters.txt",
    )
    assert mm_cmd[0] == "mkvmerge"
    assert "--gui-mode" in mm_cmd
    assert "+" in mm_cmd
    assert "--chapters" in mm_cmd

    ff_mkv = build_ffmpeg_command(
        ffmpeg_bin="ffmpeg",
        parts=parts,
        effective_mode="copy",
        container="mkv",
        quality="balanced",
        target_width=2560,
        target_height=1440,
        target_fps=60,
        output_temp_path=tmp_path / "out.mkv",
        concat_file=tmp_path / "concat.txt",
        chapters_file=None,
    )
    assert "-max_interleave_delta" in ff_mkv
    assert "-reserve_index_space" in ff_mkv

    ff_mp4 = build_ffmpeg_command(
        ffmpeg_bin="ffmpeg",
        parts=parts,
        effective_mode="copy",
        container="mp4",
        quality="balanced",
        target_width=2560,
        target_height=1440,
        target_fps=60,
        output_temp_path=tmp_path / "out.mp4",
        concat_file=tmp_path / "concat.txt",
        chapters_file=None,
    )
    assert "-max_interleave_delta" in ff_mp4
    # >4 GB total skips +faststart second full-file rewrite
    assert "+faststart" not in ff_mp4
