"""FFmpeg 9.x / AMD AMF video merger with smart stream-copy and lineage tracking."""

from __future__ import annotations

import json
import logging
import os
import re
import shutil
import subprocess
import tempfile
import threading
import time
from collections.abc import Callable
from concurrent.futures import ThreadPoolExecutor, as_completed
from dataclasses import asdict, dataclass, field
from pathlib import Path
from typing import Any

from studio_t58.config import (
    VALID_MERGE_CONTAINERS,
    VALID_MERGE_MODES,
    VALID_MERGE_QUALITIES,
    ConfigStore,
)
from studio_t58.db import (
    MERGE_STATUS_CANCELLED,
    MERGE_STATUS_DONE,
    MERGE_STATUS_FAILED,
    MERGE_STATUS_QUEUED,
    MERGE_STATUS_RENDERING,
    STATUS_UPLOADED,
    Database,
)
from studio_t58.fs_utils import move_to_trash
from studio_t58.scanner import TEMP_MERGE_MARKER, sanitize_title

logger = logging.getLogger("studio_t58.merger")

YOUTUBE_MAX_DURATION_SEC = 12 * 3600
YOUTUBE_MAX_SIZE_BYTES = 256 * 1024 * 1024 * 1024

MP4_COMPAT_VIDEO = frozenset({"h264", "hevc", "av1", "mpeg4", "vp9"})
MP4_COMPAT_AUDIO = frozenset({"aac", "mp3", "ac3", "eac3", "alac", "opus", "flac"})

# Calibrated FFmpeg 9.x AMF QVBR (0..51) & quality presets for RDNA 3 (VCN 4.0)
AMF_QUALITY_MAP: dict[str, dict[str, tuple[str, int]]] = {
    "av1_amf": {
        "high": ("quality", 20),
        "balanced": ("balanced", 26),
        "compact": ("balanced", 32),
    },
    "hevc_amf": {
        "high": ("quality", 20),
        "balanced": ("balanced", 25),
        "compact": ("balanced", 30),
    },
    "h264_amf": {
        "high": ("quality", 19),
        "balanced": ("balanced", 24),
        "compact": ("balanced", 29),
    },
}

CPU_QUALITY_MAP: dict[str, tuple[str, int]] = {
    "high": ("medium", 18),
    "balanced": ("fast", 22),
    "compact": ("fast", 27),
}


def _subprocess_kwargs() -> dict[str, Any]:
    kwargs: dict[str, Any] = {}
    if os.name == "nt":
        creationflags = getattr(subprocess, "CREATE_NO_WINDOW", 0)
        if creationflags:
            kwargs["creationflags"] = creationflags
    return kwargs


@dataclass
class FFmpegCapabilities:
    available: bool = False
    ffmpeg_bin: str = ""
    ffprobe_bin: str = ""
    mkvmerge_bin: str = ""
    version: str = ""
    encoders: list[str] = field(default_factory=list)
    has_av1_amf: bool = False
    has_hevc_amf: bool = False
    has_h264_amf: bool = False
    has_libx264: bool = False
    has_mkvmerge: bool = False

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)

    def preferred_gpu_encoder(self) -> str:
        if self.has_av1_amf:
            return "av1_amf"
        if self.has_hevc_amf:
            return "hevc_amf"
        if self.has_h264_amf:
            return "h264_amf"
        return "libx264"


def _candidate_dirs(custom_path: str = "", app_root: Path | None = None) -> list[Path]:
    dirs: list[Path] = []
    if custom_path:
        p = Path(custom_path).expanduser()
        if p.is_file():
            dirs.append(p.parent)
        elif p.is_dir():
            dirs.append(p)
    if app_root is not None:
        dirs.append(app_root / "bin" / "ffmpeg")
        dirs.append(app_root / "bin")
    if os.name == "nt":
        local_app = os.environ.get("LOCALAPPDATA", "")
        if local_app:
            dirs.append(Path(local_app) / "Microsoft" / "WinGet" / "Links")
        for prog_env in ("ProgramFiles", "ProgramFiles(x86)"):
            prog = os.environ.get(prog_env, "")
            if prog:
                dirs.append(Path(prog) / "MKVToolNix")
    return dirs


def _find_binary(name: str, custom_path: str = "", app_root: Path | None = None) -> str:
    exe = f"{name}.exe" if os.name == "nt" else name
    if custom_path and name == "ffmpeg":
        cp = Path(custom_path).expanduser()
        if cp.is_file():
            return str(cp)
    for d in _candidate_dirs(custom_path, app_root):
        cand = d / exe
        if cand.is_file():
            return str(cand)
        cand_plain = d / name
        if cand_plain.is_file():
            return str(cand_plain)
    found = shutil.which(name)
    return found or ""


def discover_ffmpeg(
    custom_path: str = "", app_root: Path | None = None
) -> FFmpegCapabilities:
    """Locate ffmpeg/ffprobe binaries and detect available AMF / CPU encoders."""
    ffmpeg_bin = _find_binary("ffmpeg", custom_path=custom_path, app_root=app_root)
    ffprobe_bin = _find_binary("ffprobe", custom_path=custom_path, app_root=app_root)
    if not ffmpeg_bin or not ffprobe_bin:
        return FFmpegCapabilities(
            available=False,
            ffmpeg_bin=ffmpeg_bin,
            ffprobe_bin=ffprobe_bin,
        )

    version = ""
    try:
        v_res = subprocess.run(
            [ffmpeg_bin, "-version"],
            capture_output=True,
            text=True,
            timeout=8,
            **_subprocess_kwargs(),
        )
        if v_res.returncode == 0 and v_res.stdout:
            first_line = v_res.stdout.splitlines()[0].strip()
            m = re.search(r"ffmpeg version\s+([^\s]+)", first_line)
            version = m.group(1) if m else first_line[:60]
    except Exception:
        return FFmpegCapabilities(available=False, ffmpeg_bin=ffmpeg_bin, ffprobe_bin=ffprobe_bin)

    encoders: list[str] = []
    try:
        e_res = subprocess.run(
            [ffmpeg_bin, "-hide_banner", "-encoders"],
            capture_output=True,
            text=True,
            timeout=10,
            **_subprocess_kwargs(),
        )
        if e_res.returncode == 0:
            for line in e_res.stdout.splitlines():
                for name in ("av1_amf", "hevc_amf", "h264_amf", "libx264"):
                    if re.search(rf"\b{name}\b", line):
                        if name not in encoders:
                            encoders.append(name)
    except Exception:
        pass

    mkvmerge_bin = _find_binary("mkvmerge", app_root=app_root)
    return FFmpegCapabilities(
        available=True,
        ffmpeg_bin=ffmpeg_bin,
        ffprobe_bin=ffprobe_bin,
        mkvmerge_bin=mkvmerge_bin,
        version=version,
        encoders=encoders,
        has_av1_amf="av1_amf" in encoders,
        has_hevc_amf="hevc_amf" in encoders,
        has_h264_amf="h264_amf" in encoders,
        has_libx264="libx264" in encoders,
        has_mkvmerge=bool(mkvmerge_bin),
    )


def _parse_fps(rate_str: str | None) -> float:
    if not rate_str or rate_str in ("0/0", "N/A"):
        return 0.0
    if "/" in rate_str:
        num, den = rate_str.split("/", 1)
        try:
            n, d = float(num), float(den)
            if d > 0:
                return round(n / d, 3)
        except ValueError:
            return 0.0
    try:
        return round(float(rate_str), 3)
    except ValueError:
        return 0.0


def probe_video(file_path: Path, ffprobe_bin: str) -> dict[str, Any]:
    """Run ffprobe on a video file and return normalized stream metadata."""
    path = Path(file_path)
    if not path.exists():
        raise FileNotFoundError(f"Файл не найден: {path}")
    stat = path.stat()

    res = subprocess.run(
        [
            ffprobe_bin,
            "-v",
            "quiet",
            "-print_format",
            "json",
            "-show_format",
            "-show_streams",
            str(path),
        ],
        capture_output=True,
        text=True,
        timeout=30,
        **_subprocess_kwargs(),
    )
    if res.returncode != 0:
        raise RuntimeError(f"ffprobe не смог прочитать файл {path.name}: {res.stderr.strip()}")

    data = json.loads(res.stdout or "{}")
    fmt = data.get("format") or {}
    streams = data.get("streams") or []

    v_stream = next((s for s in streams if s.get("codec_type") == "video"), None)
    a_stream = next((s for s in streams if s.get("codec_type") == "audio"), None)

    duration = 0.0
    for cand in (
        fmt.get("duration"),
        v_stream.get("duration") if v_stream else None,
        a_stream.get("duration") if a_stream else None,
    ):
        if cand is not None:
            try:
                val = float(cand)
                if val > 0:
                    duration = val
                    break
            except (TypeError, ValueError):
                pass

    fps = 0.0
    if v_stream:
        fps = _parse_fps(v_stream.get("avg_frame_rate")) or _parse_fps(
            v_stream.get("r_frame_rate")
        )

    return {
        "duration_sec": round(duration, 3),
        "size": stat.st_size,
        "format_name": str(fmt.get("format_name") or ""),
        "video_codec": str(v_stream.get("codec_name") or "") if v_stream else "",
        "width": int(v_stream.get("width") or 0) if v_stream else 0,
        "height": int(v_stream.get("height") or 0) if v_stream else 0,
        "fps": fps,
        "pix_fmt": str(v_stream.get("pix_fmt") or "") if v_stream else "",
        "has_audio": a_stream is not None,
        "audio_codec": str(a_stream.get("codec_name") or "") if a_stream else "",
        "audio_sample_rate": int(a_stream.get("sample_rate") or 0) if a_stream else 0,
        "audio_channels": int(a_stream.get("channels") or 0) if a_stream else 0,
        "probed_mtime": stat.st_mtime,
        "probed_size": stat.st_size,
    }


def compute_compat_signature(media_info: dict[str, Any] | None) -> dict[str, Any] | None:
    """Compute a lossless stream-copy compatibility signature matching analyze_merge_compatibility."""
    if not media_info or not isinstance(media_info, dict):
        return None
    v_codec = str(media_info.get("video_codec") or "").strip().lower()
    width = int(media_info.get("width") or 0)
    height = int(media_info.get("height") or 0)
    if not v_codec or width <= 0 or height <= 0:
        return None

    pix_fmt = str(media_info.get("pix_fmt") or "").strip().lower()
    fps_val = float(media_info.get("fps") or 0.0)
    fps_bucket = int(round(fps_val)) if fps_val > 0 else 0
    has_audio = bool(media_info.get("has_audio"))
    a_codec = str(media_info.get("audio_codec") or "").strip().lower() if has_audio else ""
    a_rate = int(media_info.get("audio_sample_rate") or 0) if has_audio else 0
    a_chans = int(media_info.get("audio_channels") or 0) if has_audio else 0

    audio_part = f"{a_codec}:{a_rate}:{a_chans}" if has_audio else "noaudio"
    key = f"{v_codec}|{width}x{height}|{pix_fmt}|{fps_bucket}|{audio_part}"
    mp4_copy_ok = v_codec in MP4_COMPAT_VIDEO and (
        not has_audio or not a_codec or a_codec in MP4_COMPAT_AUDIO
    )
    return {
        "key": key,
        "fps_bucket": fps_bucket,
        "mp4_copy_ok": mp4_copy_ok,
    }


def analyze_merge_compatibility(
    clips: list[dict[str, Any]],
    container: str = "mkv",
    caps: FFmpegCapabilities | None = None,
    output_dir: Path | None = None,
) -> dict[str, Any]:
    """Analyze whether selected clips can be lossless stream-copied or need GPU encode."""
    if not clips:
        return {
            "can_stream_copy": False,
            "copy_blockers": ["Не выбрано ни одного клипа"],
            "recommended_mode": "auto",
            "total_duration_sec": 0.0,
            "total_size_bytes": 0,
            "target_width": 0,
            "target_height": 0,
            "target_fps": 60.0,
            "warnings": [],
            "free_disk_bytes": None,
        }

    blockers: list[str] = []
    warnings: list[str] = []

    first = clips[0]
    v_codecs = {c.get("video_codec", "") for c in clips}
    resolutions = {(int(c.get("width") or 0), int(c.get("height") or 0)) for c in clips}
    pix_fmts = {c.get("pix_fmt", "") for c in clips}
    fps_vals = [float(c.get("fps") or 0.0) for c in clips if float(c.get("fps") or 0.0) > 0]
    audio_flags = {bool(c.get("has_audio")) for c in clips}

    if "" in v_codecs or (0, 0) in resolutions:
        blockers.append("У части файлов не удалось определить видеопоток")
    if len(v_codecs) > 1:
        blockers.append(f"Разные видеокодеки: {', '.join(sorted(v_codecs))}")
    if len(resolutions) > 1:
        res_txt = ", ".join(f"{w}x{h}" for w, h in sorted(resolutions))
        blockers.append(f"Разные разрешения: {res_txt}")
    if len(pix_fmts) > 1:
        blockers.append(f"Разные цветовые форматы: {', '.join(sorted(pix_fmts))}")
    if fps_vals and (max(fps_vals) - min(fps_vals) > 0.6):
        blockers.append(f"Разный FPS: {min(fps_vals):.2f} – {max(fps_vals):.2f}")

    if len(audio_flags) > 1:
        blockers.append("Часть клипов со звуком, часть без звука")
    elif True in audio_flags:
        a_codecs = {c.get("audio_codec", "") for c in clips}
        a_rates = {int(c.get("audio_sample_rate") or 0) for c in clips}
        a_chans = {int(c.get("audio_channels") or 0) for c in clips}
        if len(a_codecs) > 1:
            blockers.append(f"Разные аудиокодеки: {', '.join(sorted(a_codecs))}")
        if len(a_rates) > 1:
            blockers.append(f"Разная частота аудио: {', '.join(str(r) for r in sorted(a_rates))} Hz")
        if len(a_chans) > 1:
            blockers.append(f"Разное число аудиоканалов: {', '.join(str(c) for c in sorted(a_chans))}")

    if container == "mp4":
        for vc in v_codecs:
            if vc and vc not in MP4_COMPAT_VIDEO:
                blockers.append(f"Кодек {vc} несовместим с MP4 copy (используй MKV или GPU-рендер)")
        if True in audio_flags:
            for c in clips:
                ac = c.get("audio_codec", "")
                if ac and ac not in MP4_COMPAT_AUDIO:
                    blockers.append(f"Аудио {ac} несовместимо с MP4 copy (используй MKV или GPU-рендер)")
                    break

    can_copy = len(blockers) == 0
    total_dur = round(sum(float(c.get("duration_sec") or 0.0) for c in clips), 3)
    total_size = sum(int(c.get("size") or 0) for c in clips)

    # Pick target resolution (largest area) and fps (highest common <= 60)
    best_res = max(resolutions, key=lambda wh: wh[0] * wh[1]) if resolutions else (1920, 1080)
    target_w = best_res[0] if best_res[0] > 0 else 1920
    target_h = best_res[1] if best_res[1] > 0 else 1080
    # Ensure even dimensions for hardware encoders
    target_w += target_w % 2
    target_h += target_h % 2
    target_fps = round(max(fps_vals)) if fps_vals else 60
    if target_fps <= 0 or target_fps > 120:
        target_fps = 60

    if total_dur > YOUTUBE_MAX_DURATION_SEC:
        warnings.append(
            "Суммарная длительность превышает лимит YouTube (12 часов) — YouTube отклонит такую загрузку."
        )
    if total_size > YOUTUBE_MAX_SIZE_BYTES:
        warnings.append(
            "Суммарный размер превышает лимит YouTube (256 ГБ) — используй GPU-сжатие AV1/HEVC или раздели видео."
        )

    free_disk: int | None = None
    if output_dir is not None:
        check_dir = output_dir
        while not check_dir.exists() and check_dir.parent != check_dir:
            check_dir = check_dir.parent
        try:
            free_disk = shutil.disk_usage(check_dir).free
            needed = int(total_size * 1.05) if can_copy else int(total_size * 0.6)
            if free_disk < needed:
                warnings.append(
                    f"Мало свободного места на диске: доступно {free_disk / (1024**3):.1f} ГБ, "
                    f"может потребоваться до {needed / (1024**3):.1f} ГБ."
                )
        except OSError:
            pass

    gpu_default = caps.preferred_gpu_encoder() if caps else "av1_amf"
    recommended = "copy" if can_copy else gpu_default

    return {
        "can_stream_copy": can_copy,
        "copy_blockers": blockers,
        "recommended_mode": recommended,
        "total_duration_sec": total_dur,
        "total_size_bytes": total_size,
        "target_width": target_w,
        "target_height": target_h,
        "target_fps": target_fps,
        "warnings": warnings,
        "free_disk_bytes": free_disk,
        "primary_codec": first.get("video_codec", ""),
    }


def format_youtube_timestamp(seconds: float, force_hours: bool = False) -> str:
    sec_int = max(0, int(round(seconds)))
    h, rem = divmod(sec_int, 3600)
    m, s = divmod(rem, 60)
    if h > 0 or force_hours:
        return f"{h}:{m:02d}:{s:02d}"
    return f"{m:02d}:{s:02d}"


def build_youtube_chapters_text(
    parts: list[dict[str, Any]], total_duration_sec: float
) -> str:
    """Format YouTube chapter list (always starts at 00:00)."""
    if not parts:
        return ""
    use_hours = total_duration_sec >= 3600
    lines: list[str] = []
    for idx, p in enumerate(parts):
        offset = 0.0 if idx == 0 else float(p.get("start_offset_sec") or 0.0)
        ts = format_youtube_timestamp(offset, force_hours=use_hours)
        raw_label = (p.get("chapter_title") or "").strip()
        if not raw_label:
            raw_label = Path(p["source_filename"]).stem
        label = raw_label.replace("<", "").replace(">", "").replace("\n", " ").strip()[:80]
        lines.append(f"{ts} {label}")
    return "\n".join(lines)


def _escape_ffmeta(value: str) -> str:
    return (
        value.replace("\\", "\\\\")
        .replace("=", "\\=")
        .replace(";", "\\;")
        .replace("#", "\\#")
        .replace("\n", " ")
    )


def build_ffmetadata_chapters(parts: list[dict[str, Any]]) -> str:
    """Build FFMETADATA1 content with millisecond chapter markers."""
    lines = [";FFMETADATA1"]
    for idx, p in enumerate(parts):
        start_ms = max(0, int(round(float(p.get("start_offset_sec") or 0.0) * 1000)))
        dur_ms = max(1, int(round(float(p.get("duration_sec") or 0.0) * 1000)))
        end_ms = start_ms + dur_ms
        title = (p.get("chapter_title") or "").strip() or Path(p["source_filename"]).stem
        lines.extend(
            [
                "[CHAPTER]",
                "TIMEBASE=1/1000",
                f"START={start_ms}",
                f"END={end_ms}",
                f"title={_escape_ffmeta(title)}",
            ]
        )
    return "\n".join(lines) + "\n"


def build_ogm_chapters(parts: list[dict[str, Any]]) -> str:
    """Build simple OGM chapter text supported natively by mkvmerge."""
    lines: list[str] = []
    for idx, p in enumerate(parts, start=1):
        start_ms = max(0, int(round(float(p.get("start_offset_sec") or 0.0) * 1000)))
        hrs = start_ms // 3_600_000
        rem = start_ms % 3_600_000
        mins = rem // 60_000
        rem %= 60_000
        secs = rem // 1000
        ms = rem % 1000
        title = (p.get("chapter_title") or "").strip() or Path(p["source_filename"]).stem
        title = title.replace("\r", " ").replace("\n", " ")
        lines.append(f"CHAPTER{idx:02d}={hrs:02d}:{mins:02d}:{secs:02d}.{ms:03d}")
        lines.append(f"CHAPTER{idx:02d}NAME={title}")
    return "\n".join(lines) + "\n"


def build_mkvmerge_command(
    *,
    mkvmerge_bin: str,
    parts: list[dict[str, Any]],
    output_temp_path: Path,
    chapters_file: Path | None,
) -> list[str]:
    """Assemble fast lossless MKV append command using mkvmerge."""
    cmd: list[str] = [mkvmerge_bin, "--gui-mode", "-o", str(output_temp_path)]
    if chapters_file is not None:
        cmd.extend(["--chapters", str(chapters_file)])
    for idx, p in enumerate(parts):
        if idx > 0:
            cmd.append("+")
        cmd.append(str(Path(p["source_path"]).resolve()))
    return cmd


def _escape_concat_path(path: Path) -> str:
    # FFmpeg concat demuxer accepts forward slashes cleanly on Windows & POSIX.
    posix = path.resolve().as_posix()
    return posix.replace("'", "'\\''")


def build_ffmpeg_command(
    *,
    ffmpeg_bin: str,
    parts: list[dict[str, Any]],
    effective_mode: str,
    container: str,
    quality: str,
    target_width: int,
    target_height: int,
    target_fps: int,
    output_temp_path: Path,
    concat_file: Path | None,
    chapters_file: Path | None,
) -> list[str]:
    """Assemble the FFmpeg 9.x command line for lossless copy or AMD AMF / CPU encode."""
    cmd: list[str] = [
        ffmpeg_bin,
        "-hide_banner",
        "-y",
        "-progress",
        "pipe:1",
        "-nostats",
    ]

    if effective_mode == "copy":
        assert concat_file is not None
        cmd.extend(["-f", "concat", "-safe", "0", "-i", str(concat_file)])
        if chapters_file is not None:
            cmd.extend(["-i", str(chapters_file), "-map_metadata", "1", "-map_chapters", "1"])
        cmd.extend(["-map", "0:v", "-map", "0:a?", "-c", "copy", "-max_interleave_delta", "0"])
        if container == "mkv":
            cmd.extend(["-reserve_index_space", "512k"])
        elif container == "mp4":
            total_sz = sum(int(p.get("source_size") or 0) for p in parts)
            if total_sz < 4 * 1024 * 1024 * 1024:
                cmd.extend(["-movflags", "+faststart"])
        cmd.append(str(output_temp_path))
        return cmd

    # Transcode / GPU AMF mode with filter_complex normalization
    any_audio = any(bool(p.get("has_audio", True)) for p in parts)
    use_d3d11 = os.name == "nt" and effective_mode.endswith("_amf")

    for p in parts:
        if use_d3d11:
            cmd.extend(["-hwaccel", "d3d11va"])
        cmd.extend(["-i", str(Path(p["source_path"]).resolve())])

    meta_idx: int | None = None
    if chapters_file is not None:
        meta_idx = len(parts)
        cmd.extend(["-i", str(chapters_file)])

    filter_chains: list[str] = []
    concat_inputs: list[str] = []

    for idx, p in enumerate(parts):
        filter_chains.append(
            f"[{idx}:v]scale={target_width}:{target_height}:force_original_aspect_ratio=decrease,"
            f"pad={target_width}:{target_height}:(ow-iw)/2:(oh-ih)/2:black,"
            f"fps={target_fps},format=nv12,setsar=1[v{idx}]"
        )
        concat_inputs.append(f"[v{idx}]")
        if any_audio:
            if p.get("has_audio", True):
                filter_chains.append(
                    f"[{idx}:a]aresample=48000:async=1,"
                    f"aformat=sample_rates=48000:channel_layouts=stereo[a{idx}]"
                )
            else:
                dur = max(0.1, float(p.get("duration_sec") or 0.1))
                filter_chains.append(
                    f"anullsrc=r=48000:cl=stereo,atrim=duration={dur:.3f}[a{idx}]"
                )
            concat_inputs.append(f"[a{idx}]")

    if any_audio:
        filter_chains.append(
            f"{''.join(concat_inputs)}concat=n={len(parts)}:v=1:a=1[vout][aout]"
        )
    else:
        filter_chains.append(
            f"{''.join(concat_inputs)}concat=n={len(parts)}:v=1:a=0[vout]"
        )

    cmd.extend(["-filter_complex", ";".join(filter_chains), "-map", "[vout]"])
    if any_audio:
        cmd.extend(["-map", "[aout]"])
    if meta_idx is not None:
        cmd.extend(["-map_metadata", str(meta_idx), "-map_chapters", str(meta_idx)])

    q_key = quality if quality in VALID_MERGE_QUALITIES else "balanced"
    if effective_mode in AMF_QUALITY_MAP:
        amf_preset, qvbr_level = AMF_QUALITY_MAP[effective_mode][q_key]
        cmd.extend(
            [
                "-c:v",
                effective_mode,
                "-usage",
                "transcoding",
                "-quality",
                amf_preset,
                "-rc",
                "qvbr",
                "-qvbr_quality_level",
                str(qvbr_level),
            ]
        )
    else:
        cpu_preset, crf = CPU_QUALITY_MAP[q_key]
        cmd.extend(["-c:v", "libx264", "-preset", cpu_preset, "-crf", str(crf)])

    if any_audio:
        cmd.extend(["-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2"])

    if container == "mp4":
        cmd.extend(["-movflags", "+faststart"])

    cmd.append(str(output_temp_path))
    return cmd


def sanitize_filename(raw: str, container: str) -> str:
    ext = f".{container}"
    cleaned = re.sub(r'[<>:"/\\|?*\x00-\x1f]', "_", (raw or "").strip())
    cleaned = re.sub(r"\s+", " ", cleaned).strip(" .")
    if not cleaned:
        cleaned = f"merged_{time.strftime('%Y%m%d_%H%M%S')}"
    low = cleaned.lower()
    for known in (".mkv", ".mp4", ".mov", ".avi", ".webm"):
        if low.endswith(known):
            cleaned = cleaned[: -len(known)]
            break
    cleaned = cleaned.strip(" .") or f"merged_{time.strftime('%Y%m%d_%H%M%S')}"
    return f"{cleaned}{ext}"


def make_unique_path(directory: Path, filename: str) -> Path:
    base = directory / filename
    if not base.exists():
        return base
    stem = base.stem
    suffix = base.suffix
    idx = 2
    while True:
        candidate = directory / f"{stem}_{idx}{suffix}"
        if not candidate.exists():
            return candidate
        idx += 1


class MergeManager:
    """Runs FFmpeg video merges in a background worker with live SSE progress telemetry."""

    def __init__(
        self,
        db: Database,
        config_store: ConfigStore,
        app_root: Path | None = None,
        on_change: Callable[[], None] | None = None,
        on_merge_complete: Callable[[int, str | None], None] | None = None,
    ):
        self.db = db
        self.config_store = config_store
        self.app_root = app_root
        self._on_change = on_change
        self._on_merge_complete = on_merge_complete

        self._lock = threading.RLock()
        self._caps: FFmpegCapabilities | None = None
        self._active: dict[str, Any] | None = None
        self._queue: list[dict[str, Any]] = []
        self._job_options: dict[int, dict[str, Any]] = {}
        self._proc: subprocess.Popen[str] | None = None
        self._cancel_event = threading.Event()
        self._listeners: list[Callable[[], None]] = []

        # Background catalog ffprobe state
        self._probe_stop = threading.Event()
        self._probe_thread: threading.Thread | None = None
        self._probe_failed: set[tuple[int, int, int]] = set()
        self._probe_state: dict[str, Any] = {
            "running": False,
            "done": 0,
            "total": 0,
            "revision": 0,
        }
        self._last_result: dict[str, Any] | None = None

        self.db.reset_interrupted_merges()

    def subscribe(self, callback: Callable[[], None]) -> Callable[[], None]:
        with self._lock:
            self._listeners.append(callback)

        def unsubscribe() -> None:
            with self._lock:
                if callback in self._listeners:
                    self._listeners.remove(callback)

        return unsubscribe

    def _notify(self) -> None:
        if self._on_change:
            try:
                self._on_change()
            except Exception:
                pass
        with self._lock:
            listeners = list(self._listeners)
        for cb in listeners:
            try:
                cb()
            except Exception:
                pass

    def get_capabilities(self, refresh: bool = False) -> FFmpegCapabilities:
        with self._lock:
            if self._caps is None or refresh:
                cfg = self.config_store.get()
                self._caps = discover_ffmpeg(cfg.ffmpeg_path, app_root=self.app_root)
            return self._caps

    def is_rendering(self) -> bool:
        with self._lock:
            return self._active is not None

    def live_state(self) -> dict[str, Any]:
        caps = self.get_capabilities(refresh=False)
        with self._lock:
            active_copy = dict(self._active) if self._active is not None else None
            queued_copy = [
                {
                    "job_id": int(entry["job"]["id"]),
                    "output_filename": entry["final_path"].name,
                    "parts_count": len(entry["clips"]),
                    "source_video_ids": [
                        int(c["source_video_id"])
                        for c in entry["clips"]
                        if c.get("source_video_id") is not None
                    ],
                    "total_duration_sec": entry["analysis"]["total_duration_sec"],
                    "effective_mode": entry["effective_mode"],
                    "auto_upload": bool(entry.get("auto_upload")),
                }
                for entry in self._queue
            ]
            probe_copy = dict(self._probe_state)
            last_result_copy = dict(self._last_result) if self._last_result is not None else None
        return {
            "ffmpeg": caps.to_dict(),
            "active": active_copy,
            "is_rendering": active_copy is not None,
            "queued": queued_copy,
            "queued_count": len(queued_copy),
            "probe": probe_copy,
            "last_result": last_result_copy,
        }

    def schedule_catalog_probe(
        self,
        rows: list[dict[str, Any]] | None = None,
        *,
        force: bool = False,
    ) -> dict[str, Any]:
        """Start background ffprobe for unprobed on-disk catalog videos (non-blocking)."""
        if self._probe_stop.is_set():
            return self.live_state()["probe"]

        caps = self.get_capabilities(refresh=False)
        if not caps.available or not caps.ffprobe_bin:
            return self.live_state()["probe"]

        with self._lock:
            if self._probe_state["running"]:
                return dict(self._probe_state)
            if force:
                self._probe_failed.clear()

        candidates = rows if rows is not None else self.db.list_videos()
        pending: list[tuple[int, Path, int, float]] = []
        for row in candidates:
            if row.get("local_deleted") or row.get("is_recording"):
                continue
            p = Path(row["path"])
            if not p.is_file():
                continue
            try:
                st = p.stat()
            except OSError:
                continue

            vid = int(row["id"])
            fail_key = (vid, st.st_size, int(st.st_mtime))
            if not force and fail_key in self._probe_failed:
                continue

            cached = None
            raw_mi = row.get("media_info")
            if isinstance(raw_mi, dict):
                cached = raw_mi
            elif row.get("media_info_json"):
                try:
                    cached = json.loads(row["media_info_json"])
                except (ValueError, TypeError):
                    cached = None

            if (
                not force
                and cached
                and cached.get("probed_size") == st.st_size
                and abs(float(cached.get("probed_mtime") or 0) - st.st_mtime) < 1.0
                and cached.get("video_codec")
            ):
                continue

            pending.append((vid, p, st.st_size, st.st_mtime))

        if not pending:
            return self.live_state()["probe"]

        with self._lock:
            if self._probe_state["running"]:
                return dict(self._probe_state)
            self._probe_state["running"] = True
            self._probe_state["done"] = 0
            self._probe_state["total"] = len(pending)
            ffprobe_bin = caps.ffprobe_bin
            worker = threading.Thread(
                target=self._run_catalog_probe,
                args=(pending, ffprobe_bin),
                name="catalog-ffprobe",
                daemon=True,
            )
            self._probe_thread = worker
            snapshot = dict(self._probe_state)

        self._notify()
        worker.start()
        return snapshot

    def _run_catalog_probe(
        self,
        pending: list[tuple[int, Path, int, float]],
        ffprobe_bin: str,
    ) -> None:
        now0 = time.time()
        last_notify = now0
        last_rev_bump = now0
        updated_any = False

        def _probe_one(item: tuple[int, Path, int, float]) -> tuple[int, int, int, dict[str, Any] | None]:
            vid, path, sz, mtime = item
            if self._probe_stop.is_set():
                return (vid, sz, int(mtime), None)
            try:
                info = probe_video(path, ffprobe_bin)
                return (vid, sz, int(mtime), info)
            except Exception as exc:
                logger.debug("Catalog ffprobe skipped %s: %s", path.name, exc)
                return (vid, sz, int(mtime), None)

        try:
            with ThreadPoolExecutor(max_workers=4, thread_name_prefix="ffprobe") as pool:
                futures = [pool.submit(_probe_one, item) for item in pending]
                for fut in as_completed(futures):
                    if self._probe_stop.is_set():
                        break
                    vid, sz, mtime_int, info = fut.result()
                    if info is not None:
                        self.db.update_media_info(vid, info.get("duration_sec"), info)
                        updated_any = True
                    else:
                        with self._lock:
                            self._probe_failed.add((vid, sz, mtime_int))

                    should_notify = False
                    with self._lock:
                        self._probe_state["done"] += 1
                        now = time.time()
                        if (now - last_notify) >= 0.45:
                            last_notify = now
                            if updated_any and (now - last_rev_bump) >= 6.0:
                                self._probe_state["revision"] += 1
                                updated_any = False
                                last_rev_bump = now
                            should_notify = True
                    if should_notify:
                        self._notify()
        finally:
            with self._lock:
                self._probe_state["running"] = False
                if updated_any:
                    self._probe_state["revision"] += 1
                self._probe_thread = None
            self._notify()

    def get_or_probe_clip(
        self, path: Path, video_id: int | None = None
    ) -> dict[str, Any]:
        """Probe video with SQLite cache hit when size & mtime haven't changed."""
        caps = self.get_capabilities()
        if not caps.available:
            raise RuntimeError("FFmpeg / ffprobe не найден. Установи FFmpeg 9.x или укажи путь в настройках.")

        resolved = Path(path).expanduser().resolve()
        if not resolved.exists():
            raise FileNotFoundError(f"Файл не найден: {resolved}")
        stat = resolved.stat()

        if video_id is not None:
            row = self.db.get_video(video_id)
            if row and row.get("media_info_json"):
                try:
                    cached = json.loads(row["media_info_json"])
                    if (
                        cached.get("probed_size") == stat.st_size
                        and abs(float(cached.get("probed_mtime") or 0) - stat.st_mtime) < 1.0
                        and cached.get("duration_sec", 0) > 0
                    ):
                        return cached
                except (ValueError, TypeError):
                    pass

        info = probe_video(resolved, caps.ffprobe_bin)
        if video_id is not None:
            self.db.update_media_info(video_id, info.get("duration_sec"), info)
        return info

    def analyze_items(
        self,
        items: list[dict[str, Any]],
        container: str = "mkv",
        output_dir: str = "",
    ) -> dict[str, Any]:
        """Probe a sequence of video_ids or file paths and compute compatibility & offsets."""
        caps = self.get_capabilities()
        if not caps.available:
            raise RuntimeError("FFmpeg / ffprobe не найден. Установи FFmpeg 9.x или укажи путь в настройках.")

        probed_clips: list[dict[str, Any]] = []
        offset = 0.0

        for raw in items:
            vid = raw.get("video_id")
            path_str = raw.get("path")
            chapter_title = (raw.get("chapter_title") or "").strip()
            video_row = self.db.get_video(int(vid)) if vid is not None else None
            if video_row is not None:
                p = Path(video_row["path"])
                vid_id = int(video_row["id"])
            elif path_str:
                p = Path(path_str).expanduser().resolve()
                vid_id = None
            else:
                raise ValueError("Каждый клип должен содержать video_id или path.")

            info = self.get_or_probe_clip(p, video_id=vid_id)
            dur = float(info.get("duration_sec") or 0.0)
            clip_entry = {
                **info,
                "source_video_id": vid_id,
                "source_path": str(p.resolve()),
                "source_filename": p.name,
                "source_size": int(info.get("size") or 0),
                "start_offset_sec": round(offset, 3),
                "chapter_title": chapter_title or p.stem,
            }
            probed_clips.append(clip_entry)
            offset += dur

        out_dir_path = Path(output_dir).expanduser() if output_dir else None
        analysis = analyze_merge_compatibility(
            probed_clips,
            container=container if container in VALID_MERGE_CONTAINERS else "mkv",
            caps=caps,
            output_dir=out_dir_path,
        )
        return {
            "clips": probed_clips,
            "analysis": analysis,
            "chapters_preview": build_youtube_chapters_text(
                probed_clips, analysis["total_duration_sec"]
            ),
        }

    def _reserve_unique_path(self, out_dir: Path, filename: str) -> Path:
        with self._lock:
            reserved = set()
            if self._active is not None and self._active.get("output_path"):
                reserved.add(str(Path(self._active["output_path"]).resolve()))
            for entry in self._queue:
                reserved.add(str(entry["final_path"].resolve()))
        candidate = make_unique_path(out_dir, filename)
        stem = candidate.stem
        suffix = candidate.suffix
        idx = 2
        while str(candidate.resolve()) in reserved:
            candidate = make_unique_path(out_dir, f"{stem}_{idx}{suffix}")
            idx += 1
        return candidate

    def _launch_active_locked(self, entry: dict[str, Any]) -> None:
        job = entry["job"]
        clips = entry["clips"]
        analysis = entry["analysis"]
        effective_mode = entry["effective_mode"]
        cont = entry["container"]
        qual = entry["quality"]
        final_path = entry["final_path"]
        auto_upload = bool(entry.get("auto_upload"))

        self._cancel_event.clear()
        self._active = {
            "job_id": job["id"],
            "output_filename": final_path.name,
            "output_path": str(final_path),
            "effective_mode": effective_mode,
            "container": cont,
            "parts_count": len(clips),
            "source_video_ids": [
                int(c["source_video_id"])
                for c in clips
                if c.get("source_video_id") is not None
            ],
            "total_duration_sec": analysis["total_duration_sec"],
            "out_time_sec": 0.0,
            "percent": 0.0,
            "fps": 0.0,
            "speed": "",
            "output_size": 0,
            "throughput_bps": 0.0,
            "eta_seconds": None,
            "started_at": time.time(),
            "cancelling": False,
            "auto_upload": auto_upload,
        }

        worker = threading.Thread(
            target=self._run_merge_worker,
            args=(job, clips, analysis, effective_mode, cont, qual, final_path),
            name=f"merge-{job['id']}",
            daemon=True,
        )
        worker.start()

    def start_merge(
        self,
        *,
        items: list[dict[str, Any]],
        output_dir: str,
        output_name: str,
        title: str = "",
        mode: str = "auto",
        container: str = "mkv",
        quality: str = "balanced",
        add_chapters: bool = True,
        auto_hide_sources: bool = True,
        auto_upload: bool = False,
        privacy_status: str | None = None,
        queue_if_busy: bool = False,
    ) -> dict[str, Any]:
        """Validate inputs, create DB job, and launch or queue FFmpeg render."""
        if len(items) < 2:
            raise ValueError("Выбери минимум 2 видео для склейки.")

        with self._lock:
            is_busy = self._active is not None
            if is_busy and not queue_if_busy:
                raise RuntimeError("Уже идёт рендер другого видео. Дождись окончания или отмени его.")

        caps = self.get_capabilities()
        if not caps.available:
            raise RuntimeError("FFmpeg не найден. Установи FFmpeg 9.x или укажи путь в настройках.")

        cont = container if container in VALID_MERGE_CONTAINERS else "mkv"
        req_mode = mode if mode in VALID_MERGE_MODES else "auto"
        qual = quality if quality in VALID_MERGE_QUALITIES else "balanced"

        out_dir_str = (output_dir or "").strip()
        if not out_dir_str:
            cfg = self.config_store.get()
            out_dir_str = cfg.merge_output_dir or cfg.watch_folder
        if not out_dir_str:
            raise ValueError("Выбери папку для сохранения склеенного видео.")

        out_dir = Path(out_dir_str).expanduser().resolve()
        out_dir.mkdir(parents=True, exist_ok=True)

        analyzed = self.analyze_items(items, container=cont, output_dir=str(out_dir))
        clips = analyzed["clips"]
        analysis = analyzed["analysis"]

        if req_mode == "auto":
            effective_mode = "copy" if analysis["can_stream_copy"] else caps.preferred_gpu_encoder()
        elif req_mode == "copy":
            if not analysis["can_stream_copy"]:
                reasons = "; ".join(analysis["copy_blockers"])
                raise ValueError(
                    f"Мгновенная склейка без перекодирования невозможна ({reasons}). Выбери режим Авто или GPU."
                )
            effective_mode = "copy"
        else:
            if req_mode.endswith("_amf") and req_mode not in caps.encoders:
                raise ValueError(
                    f"Энкодер {req_mode} недоступен в текущей сборке FFmpeg. Доступны: {', '.join(caps.encoders) or 'нет'}."
                )
            effective_mode = req_mode

        # Disk space hard check before launching FFmpeg (re-checked upfront for idle starts)
        if not is_busy:
            try:
                free_bytes = shutil.disk_usage(out_dir).free
                min_needed = (
                    int(analysis["total_size_bytes"] * 1.02)
                    if effective_mode == "copy"
                    else max(512 * 1024 * 1024, int(analysis["total_size_bytes"] * 0.25))
                )
                if free_bytes < min_needed:
                    raise ValueError(
                        f"Недостаточно свободного места на диске ({free_bytes / (1024**3):.1f} ГБ доступно, "
                        f"нужно минимум {min_needed / (1024**3):.1f} ГБ)."
                    )
            except OSError:
                pass

        filename = sanitize_filename(output_name, cont)
        final_path = self._reserve_unique_path(out_dir, filename)
        final_title = sanitize_title(title or final_path.stem)

        # Persist chosen merge preferences
        self.config_store.update(
            merge_output_dir=str(out_dir),
            merge_container=cont,
            merge_mode=req_mode,
            merge_quality=qual,
            merge_chapters=add_chapters,
            merge_auto_hide_sources=auto_hide_sources,
        )

        job = self.db.create_merge_job(
            output_path=str(final_path),
            output_filename=final_path.name,
            title=final_title,
            mode=req_mode,
            container=cont,
            quality=qual,
            parts=clips,
            total_duration_sec=analysis["total_duration_sec"],
            add_chapters=add_chapters,
            auto_hide_sources=auto_hide_sources,
        )

        entry = {
            "job": job,
            "clips": clips,
            "analysis": analysis,
            "effective_mode": effective_mode,
            "container": cont,
            "quality": qual,
            "final_path": final_path,
            "auto_upload": auto_upload,
        }

        with self._lock:
            self._job_options[int(job["id"])] = {
                "auto_upload": bool(auto_upload),
                "privacy_status": privacy_status,
            }
            if self._active is None:
                self._launch_active_locked(entry)
                queued_now = False
            else:
                if not queue_if_busy:
                    self._job_options.pop(int(job["id"]), None)
                    self.db.update_merge_job_status(
                        int(job["id"]),
                        MERGE_STATUS_CANCELLED,
                        error="Уже идёт рендер другого видео",
                        completed=True,
                    )
                    raise RuntimeError("Уже идёт рендер другого видео. Дождись окончания или отмени его.")
                self._queue.append(entry)
                queued_now = True

        if queued_now:
            self.db.log_event(
                "info",
                f"Пакет добавлен в очередь склейки: {final_path.name} (клипов: {len(clips)})",
            )
        self._notify()
        return job

    def cancel_active(self, *, clear_queue: bool = False) -> bool:
        cancelled_jobs: list[dict[str, Any]] = []
        with self._lock:
            if clear_queue and self._queue:
                cancelled_jobs = list(self._queue)
                self._queue.clear()
                for entry in cancelled_jobs:
                    self._job_options.pop(int(entry["job"]["id"]), None)
            has_active = self._active is not None
            if has_active:
                self._cancel_event.set()
                self._active["cancelling"] = True
            proc = self._proc

        for entry in cancelled_jobs:
            jid = int(entry["job"]["id"])
            self.db.update_merge_job_status(
                jid,
                MERGE_STATUS_CANCELLED,
                error="Отменено пользователем",
                completed=True,
            )

        if has_active and proc is not None and proc.poll() is None:
            try:
                proc.terminate()
            except Exception:
                pass
        if has_active or cancelled_jobs:
            self._notify()
            return True
        return False

    def shutdown(self) -> None:
        self._probe_stop.set()
        self.cancel_active(clear_queue=True)

    def delete_merge_sources(
        self,
        video_id: int,
        part_ids: list[int] | None = None,
    ) -> dict[str, Any]:
        """Move local source files of a merged video to Recycle Bin.

        Allowed whenever the merged video exists on disk OR is already uploaded
        to YouTube. Optionally accepts specific merge_parts.id values.
        """
        row = self.db.get_video(video_id)
        if not row:
            raise LookupError("Видео не найдено в базе.")
        if not row.get("merge_job_id"):
            raise ValueError("Это видео не является склейкой.")
        merged_on_disk = Path(row["path"]).is_file()
        if row["status"] != STATUS_UPLOADED and not merged_on_disk:
            raise ValueError(
                "Склеенный файл не найден на диске и не загружен на YouTube — удаление исходников заблокировано."
            )

        job = self.db.get_merge_job(int(row["merge_job_id"]))
        if not job:
            raise LookupError("История склейки не найдена.")

        target_ids = {int(pid) for pid in part_ids} if part_ids else None
        deleted_count = 0
        freed_bytes = 0
        trashed_any = False
        errors: list[str] = []

        for part in job["parts"]:
            if target_ids is not None and int(part["id"]) not in target_ids:
                continue
            p = Path(part["source_path"])
            sid = part.get("source_video_id")
            if p.exists():
                try:
                    sz = p.stat().st_size
                    if move_to_trash(p):
                        trashed_any = True
                    deleted_count += 1
                    freed_bytes += sz
                except OSError as exc:
                    errors.append(f"{part['source_filename']}: {exc}")
                    continue
            if sid is not None:
                self.db.mark_local_deleted(int(sid))

        self.db.log_event(
            "info",
            f"Удалены исходники склейки {row['filename']} ({'Корзина' if trashed_any else 'диск'}): {deleted_count} файлов",
            video_id=video_id,
        )
        self._notify()
        return {
            "video_id": video_id,
            "deleted_count": deleted_count,
            "freed_bytes": freed_bytes,
            "trashed": trashed_any,
            "errors": errors,
        }

    def _run_merge_worker(
        self,
        job: dict[str, Any],
        clips: list[dict[str, Any]],
        analysis: dict[str, Any],
        effective_mode: str,
        container: str,
        quality: str,
        final_path: Path,
    ) -> None:
        job_id = int(job["id"])
        caps = self.get_capabilities()
        total_dur = max(0.1, float(analysis["total_duration_sec"] or 0.1))

        temp_output = final_path.with_name(
            f"{final_path.stem}{TEMP_MERGE_MARKER}{container}"
        )
        tmp_dir = Path(tempfile.mkdtemp(prefix="studio_t58_merge_"))
        concat_file: Path | None = None
        chapters_file: Path | None = None

        try:
            self.db.update_merge_job_status(
                job_id,
                MERGE_STATUS_RENDERING,
                effective_mode=effective_mode,
            )
            self.db.log_event(
                "info",
                f"Начата склейка ({effective_mode}): {final_path.name} (клипов: {len(clips)})",
            )

            use_mkvmerge = (
                effective_mode == "copy"
                and container == "mkv"
                and bool(caps.mkvmerge_bin)
            )
            if use_mkvmerge:
                if job.get("add_chapters", 1):
                    chapters_file = tmp_dir / "chapters.txt"
                    chapters_file.write_text(
                        build_ogm_chapters(clips), encoding="utf-8"
                    )
                cmd = build_mkvmerge_command(
                    mkvmerge_bin=caps.mkvmerge_bin,
                    parts=clips,
                    output_temp_path=temp_output,
                    chapters_file=chapters_file,
                )
                logger.info("Running mkvmerge job %s: %s", job_id, " ".join(cmd))
            else:
                if effective_mode == "copy":
                    concat_file = tmp_dir / "concat.txt"
                    concat_lines = [
                        f"file '{_escape_concat_path(Path(c['source_path']))}'"
                        for c in clips
                    ]
                    concat_file.write_text("\n".join(concat_lines) + "\n", encoding="utf-8")

                if job.get("add_chapters", 1):
                    chapters_file = tmp_dir / "chapters.ffmeta"
                    chapters_file.write_text(
                        build_ffmetadata_chapters(clips), encoding="utf-8"
                    )

                cmd = build_ffmpeg_command(
                    ffmpeg_bin=caps.ffmpeg_bin,
                    parts=clips,
                    effective_mode=effective_mode,
                    container=container,
                    quality=quality,
                    target_width=int(analysis["target_width"] or 1920),
                    target_height=int(analysis["target_height"] or 1080),
                    target_fps=int(analysis["target_fps"] or 60),
                    output_temp_path=temp_output,
                    concat_file=concat_file,
                    chapters_file=chapters_file,
                )
                logger.info("Running FFmpeg merge job %s: %s", job_id, " ".join(cmd))

            proc = subprocess.Popen(
                cmd,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True,
                encoding="utf-8",
                errors="replace",
                bufsize=1,
                **_subprocess_kwargs(),
            )
            with self._lock:
                self._proc = proc

            stderr_lines: list[str] = []

            def _drain_stderr() -> None:
                assert proc.stderr is not None
                for line in proc.stderr:
                    stderr_lines.append(line.rstrip())
                    if len(stderr_lines) > 80:
                        stderr_lines.pop(0)

            stderr_thread = threading.Thread(target=_drain_stderr, daemon=True)
            stderr_thread.start()

            assert proc.stdout is not None
            last_notify = 0.0
            if use_mkvmerge:
                for raw_line in proc.stdout:
                    line = raw_line.strip()
                    if not line:
                        continue
                    m = re.search(r"#GUI#progress\s+(\d+)%", line) or re.search(r"Progress:\s*(\d+)%", line)
                    if m:
                        pct = min(99.9, max(0.0, float(m.group(1))))
                        with self._lock:
                            if self._active is None:
                                continue
                            elapsed = max(0.25, time.time() - self._active["started_at"])
                            self._active["percent"] = round(pct, 1)
                            self._active["out_time_sec"] = round((pct / 100.0) * total_dur, 2)
                            if pct > 1.0:
                                rate = pct / elapsed
                                rem = max(0.0, 100.0 - pct)
                                self._active["eta_seconds"] = int(rem / rate) if rate > 0.01 else None
                            try:
                                if temp_output.exists():
                                    out_sz = temp_output.stat().st_size
                                    self._active["output_size"] = out_sz
                                    self._active["throughput_bps"] = round(out_sz / elapsed, 1)
                            except OSError:
                                pass
                        now = time.time()
                        if now - last_notify >= 0.35 or pct >= 99.0:
                            last_notify = now
                            self._notify()
                    elif "#GUI#error" in line or line.lower().startswith("error:"):
                        stderr_lines.append(line)
            else:
                for raw_line in proc.stdout:
                    line = raw_line.strip()
                    if "=" not in line:
                        continue
                    key, val = line.split("=", 1)
                    with self._lock:
                        if self._active is None:
                            continue
                        if key == "out_time_us":
                            try:
                                out_sec = max(0.0, int(val) / 1_000_000.0)
                                self._active["out_time_sec"] = round(out_sec, 2)
                                pct = min(99.9, (out_sec / total_dur) * 100.0)
                                self._active["percent"] = round(pct, 1)
                                elapsed = max(0.1, time.time() - self._active["started_at"])
                                if out_sec > 1.0:
                                    rate = out_sec / elapsed
                                    rem = max(0.0, total_dur - out_sec)
                                    self._active["eta_seconds"] = int(rem / rate) if rate > 0.01 else None
                            except ValueError:
                                pass
                        elif key == "fps":
                            try:
                                self._active["fps"] = round(float(val), 1)
                            except ValueError:
                                pass
                        elif key == "speed":
                            self._active["speed"] = val.strip()
                        elif key == "total_size":
                            try:
                                out_sz = max(0, int(val))
                                self._active["output_size"] = out_sz
                                elapsed = max(0.25, time.time() - self._active["started_at"])
                                self._active["throughput_bps"] = round(out_sz / elapsed, 1)
                            except ValueError:
                                pass
                        elif key == "progress":
                            now = time.time()
                            if now - last_notify >= 0.35 or val == "end":
                                last_notify = now
                                self._notify()

            rc = proc.wait()
            stderr_thread.join(timeout=2.0)

            if self._cancel_event.is_set():
                if temp_output.exists():
                    try:
                        temp_output.unlink()
                    except OSError:
                        pass
                self.db.update_merge_job_status(
                    job_id,
                    MERGE_STATUS_CANCELLED,
                    error="Отменено пользователем",
                    completed=True,
                )
                self.db.log_event("warn", f"Склейка отменена: {final_path.name}")
                with self._lock:
                    self._last_result = {
                        "job_id": job_id,
                        "status": MERGE_STATUS_CANCELLED,
                        "output_filename": final_path.name,
                        "output_video_id": None,
                        "effective_mode": effective_mode,
                        "parts_count": len(clips),
                        "output_size": 0,
                        "duration_sec": 0.0,
                        "error": None,
                        "finished_at": time.time(),
                    }
                return

            ok_codes = (0, 1) if use_mkvmerge else (0,)
            if rc not in ok_codes or not temp_output.exists():
                tool_name = "mkvmerge" if use_mkvmerge else "FFmpeg"
                tail = " | ".join(stderr_lines[-5:]) if stderr_lines else f"exit code {rc}"
                raise RuntimeError(f"{tool_name} завершился с ошибкой: {tail}")

            # Atomic promote from temp to final filename
            temp_output.replace(final_path)
            stat = final_path.stat()

            out_media = None
            out_dur = total_dur
            try:
                out_media = probe_video(final_path, caps.ffprobe_bin)
                if out_media.get("duration_sec"):
                    out_dur = float(out_media["duration_sec"])
            except Exception:
                pass

            description = ""
            if job.get("add_chapters", 1):
                chapters_text = build_youtube_chapters_text(clips, out_dur)
                cfg_desc = self.config_store.get().default_description
                if cfg_desc and chapters_text:
                    description = f"{cfg_desc}\n\n{chapters_text}"[:5000]
                else:
                    description = chapters_text[:5000]

            video_row = self.db.register_merged_video(
                job_id=job_id,
                path=str(final_path.resolve()),
                filename=final_path.name,
                title=job["title"],
                size=stat.st_size,
                mtime=stat.st_mtime,
                duration_sec=out_dur,
                description=description,
                media_info=out_media,
            )

            if job.get("auto_hide_sources", 1):
                src_ids = [
                    int(c["source_video_id"])
                    for c in clips
                    if c.get("source_video_id") is not None
                ]
                if src_ids:
                    self.db.set_videos_hidden(src_ids, True)

            self.db.update_merge_job_status(
                job_id,
                MERGE_STATUS_DONE,
                effective_mode=effective_mode,
                output_video_id=int(video_row["id"]),
                output_size=stat.st_size,
                total_duration_sec=out_dur,
                completed=True,
            )
            self.db.log_event(
                "success",
                f"Склейка готова: {final_path.name} (клипов: {len(clips)}, {effective_mode})",
                video_id=int(video_row["id"]),
            )
            with self._lock:
                job_opts = self._job_options.pop(job_id, None)
                self._last_result = {
                    "job_id": job_id,
                    "status": MERGE_STATUS_DONE,
                    "output_filename": final_path.name,
                    "output_video_id": int(video_row["id"]),
                    "effective_mode": effective_mode,
                    "parts_count": len(clips),
                    "output_size": stat.st_size,
                    "duration_sec": round(out_dur, 2),
                    "error": None,
                    "finished_at": time.time(),
                }
            if job_opts and job_opts.get("auto_upload") and self._on_merge_complete:
                try:
                    self._on_merge_complete(
                        int(video_row["id"]),
                        job_opts.get("privacy_status"),
                    )
                except Exception:
                    logger.exception("on_merge_complete callback failed for job %s", job_id)
        except Exception as exc:
            logger.exception("Merge job %s failed", job_id)
            if temp_output.exists():
                try:
                    temp_output.unlink()
                except OSError:
                    pass
            self.db.update_merge_job_status(
                job_id,
                MERGE_STATUS_FAILED,
                error=str(exc),
                completed=True,
            )
            self.db.log_event("error", f"Ошибка склейки {final_path.name}: {exc}")
            with self._lock:
                self._job_options.pop(job_id, None)
                self._last_result = {
                    "job_id": job_id,
                    "status": MERGE_STATUS_FAILED,
                    "output_filename": final_path.name,
                    "output_video_id": None,
                    "effective_mode": effective_mode,
                    "parts_count": len(clips),
                    "output_size": 0,
                    "duration_sec": 0.0,
                    "error": str(exc),
                    "finished_at": time.time(),
                }
        finally:
            shutil.rmtree(tmp_dir, ignore_errors=True)
            with self._lock:
                self._job_options.pop(job_id, None)
                self._proc = None
                self._active = None
                if self._queue and not self._probe_stop.is_set():
                    next_entry = self._queue.pop(0)
                    self._launch_active_locked(next_entry)
            self._notify()
