#!/usr/bin/env bash
# Linux/macOS/WSL equivalent of install-tools.ps1
set -e
command -v ffmpeg >/dev/null || { command -v brew && brew install ffmpeg || sudo apt-get install -y ffmpeg; }
python3 -m pip install -U yt-dlp auto-editor "scenedetect[opencv]" opentimelineio faster-whisper silero-vad
[ "${HEAVY:-0}" = 1 ] && python3 -m pip install openai-whisper whisperx
npm i -g hyperframes editly ffmpeg-skill || true
echo "✔ done"
