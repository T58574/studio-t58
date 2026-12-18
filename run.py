"""Entry point for STUDIO-T58 desktop app (pywebview + Edge WebView2) and web mode."""

from __future__ import annotations

import logging
import socket
import sys
import threading
import time
import webbrowser
from pathlib import Path

import uvicorn

from studio_t58.config import AppPaths, ConfigStore
from studio_t58.scanner import VIDEO_EXTENSIONS
from studio_t58.server import create_app

logger = logging.getLogger("studio_t58.run")


def _setup_logging(log_file: Path) -> None:
    log_file.parent.mkdir(parents=True, exist_ok=True)
    handlers: list[logging.Handler] = [logging.FileHandler(log_file, encoding="utf-8")]
    # When launched via pythonw.exe on Windows, sys.stdout may be None.
    if sys.stdout is not None:
        handlers.append(logging.StreamHandler(sys.stdout))
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
        handlers=handlers,
    )


def _find_available_port(host: str, preferred: int) -> int:
    for port in (preferred, 0):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
            sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            try:
                sock.bind((host, port))
                return int(sock.getsockname()[1])
            except OSError:
                continue
    return preferred


def _wait_for_server(host: str, port: int, timeout: float = 8.0) -> bool:
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            with socket.create_connection((host, port), timeout=0.25):
                return True
        except OSError:
            time.sleep(0.08)
    return False


def _open_browser_later(url: str) -> None:
    time.sleep(0.9)
    try:
        webbrowser.open(url)
    except Exception:
        pass


def _run_browser_mode(paths: AppPaths, config_store: ConfigStore) -> int:
    cfg = config_store.get()
    port = _find_available_port(cfg.host, cfg.port)
    url = f"http://{cfg.host}:{port}"
    app = create_app(paths=paths, config_store=config_store, desktop_mode=False)

    if sys.stdout is not None:
        print(f"\n  STUDIO-T58 running at: {url}")
        print("  Close this window or press Ctrl+C to stop.\n")

    if "--no-browser" not in sys.argv:
        threading.Thread(target=_open_browser_later, args=(url,), daemon=True).start()

    try:
        uvicorn.run(app, host=cfg.host, port=port, log_level="warning")
    finally:
        app.state.merger.shutdown()
        app.state.manager.shutdown()
        app.state.kinopoisk.close()
    return 0


def _run_desktop_mode(paths: AppPaths, config_store: ConfigStore) -> int:
    try:
        import webview
    except Exception as exc:
        logger.warning("pywebview unavailable (%s); falling back to browser mode.", exc)
        return _run_browser_mode(paths, config_store)

    cfg = config_store.get()
    port = _find_available_port(cfg.host, cfg.port)
    url = f"http://{cfg.host}:{port}"

    window_holder: list[object] = []

    def _dialog_enum(name: str, legacy_name: str):
        fd = getattr(webview, "FileDialog", None)
        if fd is not None and hasattr(fd, name):
            return getattr(fd, name)
        return getattr(webview, legacy_name)

    def pick_folder_webview(initial_dir: str = "") -> str:
        if not window_holder:
            return ""
        win = window_holder[0]
        folder_type = _dialog_enum("FOLDER", "FOLDER_DIALOG")
        result = win.create_file_dialog(
            folder_type,
            directory=initial_dir if initial_dir and Path(initial_dir).exists() else "",
        )
        if not result:
            return ""
        return str(result[0])

    def pick_files_webview(initial_dir: str = "") -> list[str]:
        if not window_holder:
            return []
        win = window_holder[0]
        open_type = _dialog_enum("OPEN", "OPEN_DIALOG")
        exts = ";".join(f"*{ext}" for ext in sorted(VIDEO_EXTENSIONS))
        result = win.create_file_dialog(
            open_type,
            directory=initial_dir if initial_dir and Path(initial_dir).exists() else "",
            allow_multiple=True,
            file_types=(f"Video files ({exts})", "All files (*.*)"),
        )
        if not result:
            return []
        return [str(p) for p in result]

    app = create_app(
        paths=paths,
        config_store=config_store,
        pick_folder_fn=pick_folder_webview,
        pick_files_fn=pick_files_webview,
        desktop_mode=True,
    )

    uv_config = uvicorn.Config(app, host=cfg.host, port=port, log_level="warning")
    server = uvicorn.Server(uv_config)
    server_thread = threading.Thread(
        target=server.run, name="uvicorn-server", daemon=True
    )
    server_thread.start()

    if not _wait_for_server(cfg.host, port, timeout=10.0):
        logger.error("Local server failed to start on %s:%s", cfg.host, port)
        server.should_exit = True
        return 1

    window = webview.create_window(
        title="STUDIO-T58",
        url=url,
        width=cfg.window_width,
        height=cfg.window_height,
        min_size=(960, 640),
        background_color="#09090b",
        text_select=True,
    )
    window_holder.append(window)

    def on_closing() -> bool:
        uploading = app.state.manager.live_state().get("active_count", 0) > 0
        rendering = app.state.merger.is_rendering()
        if uploading or rendering:
            is_ru = config_store.get().language == "ru"
            title = "STUDIO-T58"
            msg = (
                "Сейчас идёт загрузка или склейка видео. Всё равно закрыть приложение?"
                if is_ru
                else "An upload or video render is still running. Close STUDIO-T58 anyway?"
            )
            try:
                confirmed = window.create_confirmation_dialog(title, msg)
                if not confirmed:
                    return False
            except Exception:
                pass
        try:
            w = int(getattr(window, "width", cfg.window_width) or cfg.window_width)
            h = int(getattr(window, "height", cfg.window_height) or cfg.window_height)
            config_store.update(window_width=w, window_height=h)
        except Exception:
            pass
        return True

    window.events.closing += on_closing

    try:
        webview.start(gui="edgechromium" if sys.platform == "win32" else None)
    finally:
        app.state.merger.shutdown()
        app.state.manager.shutdown()
        app.state.kinopoisk.close()
        server.should_exit = True
        server_thread.join(timeout=3.0)
    return 0


def main() -> int:
    root = Path(__file__).resolve().parent
    paths = AppPaths.from_root(root)
    _setup_logging(paths.log_file)
    config_store = ConfigStore(paths.config_file)

    force_browser = "--browser" in sys.argv or "--no-browser" in sys.argv
    if force_browser:
        return _run_browser_mode(paths, config_store)
    return _run_desktop_mode(paths, config_store)


if __name__ == "__main__":
    raise SystemExit(main())
