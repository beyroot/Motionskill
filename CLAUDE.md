# Cryptoyar Motion Kit — دستورالعمل Claude

**زبان کار: فارسی، راست‌به‌چپ.** پاسخ‌ها، متن ویدیوها و مستندات به فارسی؛ کد و دستورات به انگلیسی.

## قبل از هر کار ویدیویی/موشن
1. اسکیل `cryptoyar-director` را بخوان → ردیف مناسب جدول نگاشت را انتخاب کن.
2. اسکیل‌های آن ردیف را (با پیشوندشان) بخوان؛ برای موشن داخل اپ `cryptoyar-motion`.
3. فرض‌ها را اعلام کن و بساز؛ برای تصمیم‌های سلیقه‌ای سؤال نپرس.

## نقشه‌ی پیشوند اسکیل‌ها (`.claude/skills/`)
| پیشوند | منبع | # |
|---|---|---|
| `hf-` | heygen-com/hyperframes | 1 |
| `ff-` | kajisho5/ffmpeg-skill (+ MCP در `.mcp.json`) | 2 |
| `cs-` | AgriciDaniel/claude-shorts | 5 |
| `ge-` | kurbaitaev/ghost-editor | 6 |
| `ia-` | iart-ai (۱۹ پک motion-skills) | 7 |
| `3d-` | CloudAI-X/threejs-skills | 9 |
| `vu-` | browser-use/video-use | 11 |
| `ey-` | moritzkremb/claude-eyes | 12 |
| `ae-` | WyattBlue/auto-editor | 15 |
| `dr-` | samuelgursky/davinci-resolve-mcp | 19 |
| `yap-` | cathrynlavery/yap-studio | 21 |
| `t1-` | talsiach/take-one | 22 |
| `rm-` | remotion-dev/skills | 25 |
| `hk-` | nateherkai/herk-edit-kit | 26 |
| `lf-` | LottieFiles/motion-design-skill | 30 |
| `bb-` | Barty-Bart/motion-graphics | 31 |
| `hs-` | howseen-ai/claude-motion-design | 32 |
| `mg-` | Mort1d/motion-graphics-skills | 33 |
| `cryptoyar-*` | قوانین برند و روتر | — |

ابزارهای بدون اسکیل (از Bash): `whisper`، `whisperx`، `yt-dlp`، `silero-vad`، `scenedetect`، `editly`، `otioconvert`، `ffmpeg`. کتابخانه‌ها: `gsap`، `motion`، `lottie-web`، `remotion`، `three`.

## ساختار
- `brand/` — `tokens.css` و فونت Vazirmatn (OFL).
- `data/tools.json`، `data/pipelines.json` — منبع حقیقت؛ بعد از تغییر: `node build/gen.mjs && node build/shoot.mjs`.
- `docs/` — هاب `index.html`، نقشه `map.html`، ۳۳ چیت‌شیت HTML و PNG.
- `examples/` — نمونه‌های رندرشده (هر کدام پوشه‌ی جدا).
- `scripts/install-skills.sh` — نصب/به‌روزرسانی همه‌ی اسکیل‌ها. `scripts/install-tools.ps1` — ابزارهای ویندوز.

## قواعد
- نام‌گذاری خروجی: `examples/NN-slug/` یا `projects/slug/`؛ فایل نهایی `cryptoyar-<slug>.mp4`.
- هر رندر: `ffprobe` + کانتکت‌شیت ۳ فریمی + نگاه کردن قبل از اعلام اتمام.
- تله‌متری ابزارها خاموش (`DO_NOT_TRACK=1`).
