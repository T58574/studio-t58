@echo off
chcp 65001 >nul
title YTExporter
cd /d "%~dp0"

if not exist ".venv\Scripts\python.exe" (
    echo [YTExporter] Creating virtual environment...
    python -m venv .venv
    if errorlevel 1 (
        echo [ERROR] Python 3.11+ not found in PATH.
        pause
        exit /b 1
    )
    echo [YTExporter] Installing dependencies...
    .venv\Scripts\pip.exe install -r requirements.txt
)

REM Sync dependencies if pywebview is not yet installed (upgrade from older version)
.venv\Scripts\python.exe -c "import webview" >nul 2>&1
if errorlevel 1 (
    echo [YTExporter] Installing desktop window dependencies...
    .venv\Scripts\pip.exe install -r requirements.txt
)

if "%~1"=="--browser" (
    .venv\Scripts\python.exe run.py --browser
    pause
    exit /b 0
)

if exist ".venv\Scripts\pythonw.exe" (
    start "" ".venv\Scripts\pythonw.exe" run.py
) else (
    .venv\Scripts\python.exe run.py
    pause
)
