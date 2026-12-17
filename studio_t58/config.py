"""Application paths and persistent JSON configuration."""

from __future__ import annotations

import json
import threading
from dataclasses import asdict, dataclass
from pathlib import Path

VALID_PRIVACY = ("private", "unlisted", "public")
VALID_CHUNK_MB = (8, 16, 32, 64)
VALID_LANGUAGES = ("", "en", "ru")
VALID_MERGE_CONTAINERS = ("mkv", "mp4")
VALID_MERGE_MODES = ("auto", "copy", "av1_amf", "hevc_amf", "h264_amf", "libx264")
VALID_MERGE_QUALITIES = ("high", "balanced", "compact")
MIN_CONCURRENT = 1
MAX_CONCURRENT = 4


@dataclass(frozen=True)
class AppPaths:
    root: Path
    config_file: Path
    db_file: Path
    client_secrets: Path
    token_file: Path
    log_file: Path
    cache_dir: Path
    covers_dir: Path

    @classmethod
    def from_root(cls, root: Path) -> "AppPaths":
        root = Path(root).resolve()
        return cls(
            root=root,
            config_file=root / "config.json",
            db_file=root / "studio_t58.db",
            client_secrets=root / "client_secrets.json",
            token_file=root / "token.json",
            log_file=root / "studio_t58.log",
            cache_dir=root / "studio_cache",
            covers_dir=root / "covers",
        )


@dataclass
class AppConfig:
    watch_folder: str = ""
    max_concurrent: int = 2
    chunk_size_mb: int = 32
    privacy_status: str = "private"
    default_description: str = ""
    default_tags: str = ""
    recursive_scan: bool = True
    hide_completed: bool = True
    language: str = ""
    merge_output_dir: str = ""
    merge_container: str = "mkv"
    merge_mode: str = "auto"
    merge_quality: str = "balanced"
    merge_chapters: bool = True
    merge_auto_hide_sources: bool = True
    ffmpeg_path: str = ""
    kinopoisk_api_key: str = ""
    covers_output_dir: str = ""
    window_width: int = 1360
    window_height: int = 880
    host: str = "127.0.0.1"
    port: int = 8765

    def normalized(self) -> "AppConfig":
        concurrent = max(MIN_CONCURRENT, min(MAX_CONCURRENT, int(self.max_concurrent)))
        chunk_mb = int(self.chunk_size_mb)
        if chunk_mb not in VALID_CHUNK_MB:
            chunk_mb = 32
        privacy = self.privacy_status if self.privacy_status in VALID_PRIVACY else "private"
        lang = str(self.language or "").strip().lower()
        if lang not in VALID_LANGUAGES:
            lang = ""
        container = str(self.merge_container or "mkv").strip().lower()
        if container not in VALID_MERGE_CONTAINERS:
            container = "mkv"
        mode = str(self.merge_mode or "auto").strip().lower()
        if mode not in VALID_MERGE_MODES:
            mode = "auto"
        quality = str(self.merge_quality or "balanced").strip().lower()
        if quality not in VALID_MERGE_QUALITIES:
            quality = "balanced"
        win_w = max(860, min(3840, int(self.window_width or 1280)))
        win_h = max(600, min(2160, int(self.window_height or 860)))
        port = int(self.port) if 1024 <= int(self.port) <= 65535 else 8765
        return AppConfig(
            watch_folder=str(self.watch_folder or "").strip(),
            max_concurrent=concurrent,
            chunk_size_mb=chunk_mb,
            privacy_status=privacy,
            default_description=str(self.default_description or "").strip()[:5000],
            default_tags=str(self.default_tags or "").strip()[:500],
            recursive_scan=bool(self.recursive_scan),
            hide_completed=bool(self.hide_completed),
            language=lang,
            merge_output_dir=str(self.merge_output_dir or "").strip(),
            merge_container=container,
            merge_mode=mode,
            merge_quality=quality,
            merge_chapters=bool(self.merge_chapters),
            merge_auto_hide_sources=bool(self.merge_auto_hide_sources),
            ffmpeg_path=str(self.ffmpeg_path or "").strip(),
            kinopoisk_api_key=str(self.kinopoisk_api_key or "").strip(),
            covers_output_dir=str(self.covers_output_dir or "").strip(),
            window_width=win_w,
            window_height=win_h,
            host=str(self.host or "127.0.0.1").strip() or "127.0.0.1",
            port=port,
        )

    @property
    def chunk_size_bytes(self) -> int:
        # Must be a multiple of 256 KiB per Google Resumable Upload spec.
        return self.chunk_size_mb * 1024 * 1024


class ConfigStore:
    """Thread-safe persistent JSON config."""

    def __init__(self, config_file: Path):
        self.config_file = Path(config_file)
        self._lock = threading.RLock()
        self._config = self._load_from_disk()

    def _load_from_disk(self) -> AppConfig:
        if not self.config_file.exists():
            return AppConfig()
        try:
            raw = json.loads(self.config_file.read_text(encoding="utf-8"))
            if not isinstance(raw, dict):
                return AppConfig()
            allowed = {k: v for k, v in raw.items() if k in AppConfig.__dataclass_fields__}
            return AppConfig(**allowed).normalized()
        except (OSError, ValueError, TypeError):
            return AppConfig()

    def get(self) -> AppConfig:
        with self._lock:
            return AppConfig(**asdict(self._config))

    def update(self, **kwargs) -> AppConfig:
        with self._lock:
            data = asdict(self._config)
            for k, v in kwargs.items():
                if k in data and v is not None:
                    data[k] = v
            self._config = AppConfig(**data).normalized()
            self._save_locked()
            return AppConfig(**asdict(self._config))

    def _save_locked(self) -> None:
        self.config_file.parent.mkdir(parents=True, exist_ok=True)
        tmp = self.config_file.with_suffix(".json.tmp")
        tmp.write_text(
            json.dumps(asdict(self._config), ensure_ascii=False, indent=2),
            encoding="utf-8",
        )
        tmp.replace(self.config_file)
