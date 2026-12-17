# STUDIO-T58

Personal film studio, YouTube/RuTube cover generator, screening journal, AMD AMF GPU video merger, and resumable YouTube archive uploader in a single local desktop app.

![STUDIO-T58 Dashboard](docs/screenshot.png)

## Features

- **Film Studio & Cover Lab**: search any movie via Kinopoisk Unofficial API (with no-key fallback), automatically pull high-res posters, horizontal stills, director, genres, cast, runtime, ratings, and synopsis, and generate ready-to-publish 16:9 covers (`1280×720` / `1920×1080`) purely in code via HTML5 Canvas.
- **4 Cover Presets & Live Customization**: switch between **Cinema**, **Editorial**, **Collector**, and **Bold YT** layouts, place the poster left/right/full-bleed, auto-extract accent colors from the poster, pick from film frames or upload custom artwork, toggle personal & KP/IMDb scores, and export YouTube/RuTube-ready JPEG (< 2 MB) or PNG files.
- **Film Info Sheet & One-Click Export**: formatted metadata block ready to paste into YouTube / RuTube descriptions or apply directly to any video in the Catalog.
- **Screening Journal**: local SQLite movie log with watched/planned/watching/dropped statuses, personal 0–10 ratings, notes, statistics, and instant reload into the Cover Lab.
- **Native Desktop Window**: launches in its own standalone window (`pywebview` + Edge WebView2 on Windows) with close-protection during active uploads or renders, plus `--browser` fallback.
- **Video Merger with AMD AMF GPU Acceleration (FFmpeg 9.x)**: stitch any number of clips losslessly or via AMD AMF (`av1_amf`, `hevc_amf`, `h264_amf`) with MKV/MP4 switching, embedded & YouTube chapters, and part lineage tracking.
- **Full-Speed Multi-Stream YouTube Uploads**: direct `httpx` implementation of Google Resumable Upload with 1–4 concurrent streams, configurable 16 / 32 / 64 MB chunks, true resume across restarts, and Pacific Time quota tracking.
- **Bilingual UI (EN / RU)**: instant language switching in the top bar.

## Requirements

- Python 3.11+
- [FFmpeg](https://www.ffmpeg.org/) (recommended: FFmpeg 9.x via `winget install Gyan.FFmpeg` on Windows) for the **Merge** feature.
- Optional: a free [Kinopoisk Unofficial API](https://kinopoiskapiunofficial.tech/) key (`X-API-KEY`), entered once in **Settings**, for automatic Russian/English film search, cast, director, ratings, posters, and stills.
- Optional: your own Google Cloud OAuth Desktop client (`client_secrets.json`) for YouTube uploads.

## Quick Start

### Windows

Double-click **`start.bat`**:
- On the first run, it automatically creates `.venv` and installs dependencies.
- Starts the local server and opens the **STUDIO-T58** desktop window (`start.bat --browser` opens in your default browser).

### Linux / macOS / Terminal

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/python run.py
```

Run in browser mode without auto-opening a tab:

```bash
.venv/bin/python run.py --no-browser
```

## One-time Google Cloud Setup (for YouTube Uploads)

Every user runs STUDIO-T58 with their own Google Cloud project (never share `client_secrets.json`):

1. Open [Google Cloud Console](https://console.cloud.google.com/) and create a project (e.g., `STUDIO-T58`).
2. Enable **YouTube Data API v3**.
3. Configure **OAuth consent screen** (`External`), add scopes `youtube.upload` and `youtube.readonly`, and publish to **In production**.
4. Create an OAuth **Desktop app** client, download the JSON, rename it to `client_secrets.json`, and place it in the project root next to `run.py` (see `client_secrets_template.json`).
5. Verify your channel at [youtube.com/verify](https://www.youtube.com/verify) for videos longer than 15 minutes.

## Tests

```bash
.venv/bin/pytest -v
```
