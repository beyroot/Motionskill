---
name: cryptoyar-director
description: روتر اصلی محتوای ویدیویی و موشن Cryptoyar. قبل از ساخت هر ویدیو، ریلز، شورت، پرومو، چارت متحرک، اینفوگرافیک، انیمیشن UI یا ادیت فیلم برای Cryptoyar این را بخوان؛ درخواست را به pipeline درست از ۱۴۶ اسکیل نصب‌شده نگاشت می‌کند و قوانین برند (RTL فارسی، Vazirmatn، پالت، موشن سریع و قابل‌اعتماد) را اعمال می‌کند. Use first for any Cryptoyar video, reel, short, promo, animated chart, infographic, motion or edit request.
---

# کارگردان Cryptoyar — نقشه‌ی مسیر

## ۱. اول این سه را مشخص کن (بدون پرسیدن، فرض را اعلام کن)
1. **خروجی:** ریلز/شورت ۱۰۸۰×۱۹۲۰ (پیش‌فرض) · یوتیوب ۱۹۲۰×۱۰۸۰ · پست ۱۰۸۰×۱۳۵۰ · داخل اپ (UI).
2. **ورودی:** هیچ (از صفر) · فیلم خام · ویدیوی بلند · لینک مرجع · داده/API.
3. **شدت موشن:** ۳–۴ برای داده و قیمت · ۶–۷ برای پرومو و لانچ.

## ۲. جدول نگاشت (Intent → Pipeline)

| # | خواسته | جمله‌ی نمونه | زنجیره‌ی ابزار (به ترتیب) |
|---|---|---|---|
| 1 | ویدیوی موشن برند / پرومو | «پرومو ۱۵ ثانیه‌ای اپ» | motion-design-skill (`/lf-motion-design`) → HyperFrames (`/hf-motion-doctrine → /hf-hyperframes`) → GSAP (`timeline + seek(t)`) → ffmpeg-skill (`export + check`) |
| 2 | ریلز از فیلم خام چهره‌محور | «این ضبط رو ریلز کن» | auto-editor (`حذف سکوت`) → WhisperX (`کلمه‌به‌کلمه fa`) → ghost-editor (`/ge-ghost-editor`) → ffmpeg-skill (`reels 9:16 + LUFS`) → yap-studio (`/yap-verify-video`) |
| 3 | شورت از لایو / ویدیوی بلند | «از لایو ۵ شورت دربیار» | yt-dlp (`دانلود`) → claude-shorts (`/cs-shorts`) → Remotion Skills (`کپشن`) → ffmpeg-skill (`خروجی پلتفرم`) |
| 4 | چارت و اینفوگرافیک بازار متحرک | «نمودار دامیننس رو متحرک کن» | iart motion-skills (`/ia-chart-animation`) → HyperFrames (`رندر HTML`) → ffmpeg-skill (`check`) |
| 5 | قالب داده‌محور روزانه (قیمت از API) | «ویدیوی قیمت روزانه» | Remotion Skills (`/rm-remotion-create`) → Remotion (`props از API`) → ffmpeg-skill (`export`) |
| 6 | ویدیوی آموزشی / توضیحی | «بلاک‌چین چیه؟ ۶۰ ثانیه» | iart motion-skills (`/ia-explainer-video`) → Barty motion-graphics (`/bb-explainer-engaging`) → video-use (`/vu-manim-video`) → ffmpeg-skill (`loudnorm`) |
| 7 | B-roll موشن روی صحبت | «پشت حرفام گرافیک بذار» | Whisper (`رونویسی`) → Barty motion-graphics (`/bb-motion-broll`) → herk-edit-kit (`/hk-video-storytelling`) → ffmpeg-skill (`overlay`) |
| 8 | فیلم لانچ / تبلیغ کامل با موسیقی | «فیلم لانچ نسخه‌ی جدید» | Take One (`/t1-take-one`) → motion-graphics-skills (`/mg-motion-graphics`) → claude-motion-design (`QA pipeline`) |
| 9 | صحنه‌ی سه‌بعدی (سکه، شبکه) | «سکه‌ی طلایی سه‌بعدی» | threejs-skills (`/3d-threejs-fundamentals`) → threejs-skills (`/3d-threejs-postprocessing`) → HyperFrames (`ضبط فریم`) |
| 10 | الگوبرداری از ویدیوی مرجع | «مثل این ویدیو بساز» | yt-dlp (`دانلود مرجع`) → claude-eyes (`/ey-eyes DNA`) → PySceneDetect (`ریتم کات`) → HyperFrames (`/hf-reverse-any-video`) |
| 11 | موشن داخل اپ PWA | «انیمیشن تیک قیمت» | motion-design-skill (`طراحی`) → Motion (`spring bounce:0`) → lottie-web (`فقط milestone`) |
| 12 | تحویل به ادیتور انسانی | «بده توی Resolve پولیش کنم» | auto-editor (`--export resolve`) → OpenTimelineIO (`otioconvert`) → davinci-resolve-mcp (`/dr-resolve-color`) |

اینفوگرافیک همین جدول: `docs/map.html` · چیت‌شیت هر ابزار: `docs/cheatsheets/NN-id.html`.

## ۳. قوانین برند (همیشه)
- **زبان و جهت:** فارسی، `dir="rtl"`، فونت `Vazirmatn` از `brand/fonts/`. اعداد فارسی در متن؛ قیمت دلاری با ارقام لاتین و `tabular-nums` و `direction:ltr`.
- **پالت:** `brand/tokens.css` — زمینه `#070B14`، طلایی برند `#F7B500`، صعود `#16C784`، نزول `#EA3943`. هیچ‌وقت صعود/نزول را فقط با رنگ نشان نده: ▲/▼ یا +/− کنارش.
- **موشن:** سریع، دقیق، قابل‌اعتماد. ورود `ease-out` (expo/power3.out)، هرگز `ease-in` برای ورود، هرگز از `scale(0)` (حداقل 0.85–0.95). جهت‌های افقی در RTL آینه شوند: «جلو» = حرکت به سمت چپ.
- **ایمنی محتوا:** هر محتوای سیگنال/قیمت جمله‌ی «این محتوا آموزشی است و توصیه‌ی مالی نیست.» را داشته باشد. ضرر را جشن نگیر (کانفتی فقط برای milestone).
- **صدا:** لودنس ‎-14 LUFS برای سوشال (`ff-ffmpeg-skill` یا `loudnorm`).
- **Safe area:** متن کلیدی داخل ۸۰٪ وسط؛ در ۹:۱۶، ۲۵۰px پایین برای UI اینستاگرام خالی بماند.
- **موشن داخل اپ:** از اسکیل `cryptoyar-motion` پیروی کن (Motion، NumberFlow، Vaul/Sonner).

## ۴. چرخه‌ی کار (برای هر ویدیو)
1. انتخاب ردیف جدول بالا → خواندن SKILL.md اسکیل‌های آن ردیف.
2. ساخت در `examples/<NN-name>/` یا `projects/<name>/`.
3. `hyperframes lint` / `check` (یا معادل ابزار) → صفر خطا.
4. اسنپ‌شات ۳ فریم (ابتدا/وسط/انتها) و نگاه کردن به آن‌ها قبل از گزارش.
5. رندر → `ffprobe` (ابعاد، مدت، fps) → تحویل + کانتکت‌شیت.

## ۵. محدودیت‌های سیستم کاربر (Windows 11، Ryzen 7 7730U، 16GB، بدون GPU انویدیا)
- **MotionClone** فقط روی GPU ابری. **Uncut** و اپ **yap-studio** فقط مک (اسکیل‌های yap کار می‌کنند).
- Whisper/WhisperX روی CPU: مدل `small`/`medium` و `--compute_type int8`.
- DaVinci Resolve MCP فقط وقتی Resolve روی لپ‌تاپ باز است.
- رندر HyperFrames/Remotion: Chrome لوکال؛ ویدیوی ۳۰ ثانیه حدود ۱–۲ دقیقه.

## ۶. حریم خصوصی
تله‌متری HyperFrames را نفرست (`DO_NOT_TRACK=1`، دستورات `events` و `feedback` را اجرا نکن) مگر کاربر بخواهد. قبل از هر سرویس پولی (take-one، HeyGen، ElevenLabs) هزینه را بگو.
