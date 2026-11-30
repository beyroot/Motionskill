# Cryptoyar Motion Kit — نصب ابزارهای خط فرمان روی ویندوز ۱۱
# اجرا: PowerShell (Admin نیاز نیست) →  powershell -ExecutionPolicy Bypass -File scripts\install-tools.ps1
# Whisper/WhisperX عمداً نصب نمی‌شوند (حجم زیاد). برای زیرنویس سبک: -WithCaptions  (faster-whisper)
param([switch]$WithCaptions)
$ErrorActionPreference = "Continue"
[Console]::OutputEncoding = [Text.Encoding]::UTF8
function Step($t){ Write-Host "`n▶ $t" -ForegroundColor Cyan }

Step "پایه: FFmpeg, Node 22, Python 3.12, Git (winget)"
winget install --id Gyan.FFmpeg -e --accept-source-agreements --accept-package-agreements
winget install --id OpenJS.NodeJS.LTS -e
winget install --id Python.Python.3.12 -e
winget install --id Git.Git -e

Step "پایتون: yt-dlp, auto-editor, PySceneDetect, OpenTimelineIO"
py -3.12 -m pip install --upgrade pip
py -3.12 -m pip install yt-dlp auto-editor "scenedetect[opencv]" opentimelineio
if ($WithCaptions) { py -3.12 -m pip install faster-whisper }   # ~۲۰۰MB + مدل در اولین اجرا

Step "Node: HyperFrames CLI, Remotion, editly, ffmpeg-skill, Playwright"
npm i -g hyperframes editly ffmpeg-skill
npx -y playwright install chromium

Step "اسکیل‌ها: کپی پروژه‌ای در .claude/skills (از قبل در ریپو هست). برای نصب سراسری:"
Write-Host "  npx skills add heygen-com/hyperframes   |  npx ffmpeg-skill setup  |  npx skills add remotion-dev/skills"

Step "بررسی"
ffmpeg -version | Select-Object -First 1
yt-dlp --version; auto-editor --version; scenedetect version
Write-Host "`n✔ تمام شد. Claude Code را در پوشه‌ی پروژه باز کنید." -ForegroundColor Green
