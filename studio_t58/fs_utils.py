"""Cross-platform filesystem helpers: Recycle Bin deletion and OS shell launch."""

from __future__ import annotations

import ctypes
import os
import subprocess
import sys
from ctypes import wintypes
from pathlib import Path


class _SHFILEOPSTRUCTW(ctypes.Structure):
    _fields_ = [
        ("hwnd", wintypes.HWND),
        ("wFunc", wintypes.UINT),
        ("pFrom", wintypes.LPCWSTR),
        ("pTo", wintypes.LPCWSTR),
        ("fFlags", wintypes.WORD),
        ("fAnyOperationsAborted", wintypes.BOOL),
        ("hNameMappings", wintypes.LPVOID),
        ("lpszProgressTitle", wintypes.LPCWSTR),
    ]


_FO_DELETE = 3
_FOF_SILENT = 0x0004
_FOF_NOCONFIRMATION = 0x0010
_FOF_ALLOWUNDO = 0x0040
_FOF_NOERRORUI = 0x0400


def move_to_trash(path: Path) -> bool:
    """Move a local file to the Windows Recycle Bin (with POSIX unlink fallback).

    Returns True if the file was moved to the OS trash, False if unlinked directly.
    """
    target = Path(path)
    if not target.exists():
        return False

    if sys.platform == "win32":
        resolved = str(target.resolve())
        # SHFileOperationW expects a double-null-terminated string list;
        # create_unicode_buffer appends one NUL, so resolved + "\0" ends with "\0\0".
        p_from_buf = ctypes.create_unicode_buffer(resolved + "\0")
        op = _SHFILEOPSTRUCTW()
        op.hwnd = None
        op.wFunc = _FO_DELETE
        op.pFrom = ctypes.cast(p_from_buf, wintypes.LPCWSTR)
        op.pTo = None
        op.fFlags = _FOF_ALLOWUNDO | _FOF_NOCONFIRMATION | _FOF_SILENT | _FOF_NOERRORUI
        op.fAnyOperationsAborted = False
        op.hNameMappings = None
        op.lpszProgressTitle = None

        res = ctypes.windll.shell32.SHFileOperationW(ctypes.byref(op))
        if res != 0 or op.fAnyOperationsAborted:
            raise OSError(f"Не удалось переместить файл в Корзину (код {res}): {target.name}")
        return True

    target.unlink()
    return False


def open_in_system_player(path: Path) -> None:
    """Open a local video file with the OS default media player."""
    target = Path(path).expanduser()
    if not target.exists():
        raise FileNotFoundError(f"Файл не найден: {target}")
    resolved = str(target.resolve())
    if sys.platform == "win32":
        os.startfile(resolved)  # type: ignore[attr-defined]
    elif sys.platform == "darwin":
        subprocess.Popen(["open", resolved])
    else:
        subprocess.Popen(["xdg-open", resolved])


def reveal_in_file_manager(path: Path) -> None:
    """Highlight a file (or open a folder) in the OS file manager."""
    target = Path(path).expanduser()
    if not target.exists():
        raise FileNotFoundError(f"Файл или папка не найдены: {target}")
    resolved = target.resolve()
    folder = resolved if resolved.is_dir() else resolved.parent
    if sys.platform == "win32":
        if resolved.is_file():
            subprocess.Popen(["explorer", "/select,", str(resolved)])
        else:
            os.startfile(str(folder))  # type: ignore[attr-defined]
    elif sys.platform == "darwin":
        if resolved.is_file():
            subprocess.Popen(["open", "-R", str(resolved)])
        else:
            subprocess.Popen(["open", str(folder)])
    else:
        subprocess.Popen(["xdg-open", str(folder)])
