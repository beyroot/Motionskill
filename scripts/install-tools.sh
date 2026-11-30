#!/usr/bin/env bash
# Linux/macOS/WSL equivalent of install-tools.ps1
set -e
command -v ffmpeg >/dev/null || { command -v brew && brew install ffmpeg || sudo apt-get install -y ffmpeg; }
python3 -m pip install -U yt-dlp auto-editor "scenedetect[opencv]" opentimelineio
# Whisper/WhisperX intentionally skipped (large). Light captions: CAPTIONS=1
[ "${CAPTIONS:-0}" = 1 ] && python3 -m pip install faster-whisper || true
npm i -g hyperframes editly ffmpeg-skill || true
echo "✔ done"
