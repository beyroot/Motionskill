<div dir="rtl">

# 🎬 کیت موشن Cryptoyar

۳۳ ابزار و **۱۴۸ اسکیل** ساخت و ادیت ویدیو با هوش مصنوعی، نصب‌شده و نقشه‌بندی‌شده برای محتوای برند **Cryptoyar** — فارسی و راست‌به‌چپ.

![نقشه‌ی مسیرها](docs/png/map.png)

## شروع سریع (ویندوز ۱۱)
1. `git clone` این ریپو و ورود به پوشه.
2. PowerShell: `powershell -ExecutionPolicy Bypass -File scripts\install-tools.ps1`
3. `claude` را در همین پوشه اجرا کن — اسکیل‌ها خودکار شناخته می‌شوند.
4. بنویس: «یه ریلز ۱۰ ثانیه‌ای سیگنال BTC بساز» → `cryptoyar-director` مسیر را انتخاب می‌کند.

## چه چیزی داخل است
| مسیر | محتوا |
|---|---|
| `docs/index.html` | هاب اینفوگرافیک ۳۳ ابزار (کلیک ← چیت‌شیت) |
| `docs/map.html` | نقشه‌ی «چه بخواهی ← کدام ابزارها» (۱۲ pipeline) |
| `docs/cheatsheets/` | چیت‌شیت هر ابزار: چیست، کی صدا بزنم، چه اتفاقی می‌افتد، دستورات، کاربرد Cryptoyar |
| `docs/png/` | نسخه‌ی PNG همه (قابل انتشار) |
| `.claude/skills/` | ۱۴۸ اسکیل با پیشوند منبع (`hf-`، `ge-`، `ia-` …) |
| `CLAUDE.md` | دستورالعمل کار Claude در این پروژه |
| `examples/01-btc-signal/` | نمونه‌ی واقعی: ریلز ۱۰ ثانیه‌ای سیگنال BTC با HyperFrames |

## نمونه‌ی رندرشده
![کانتکت‌شیت نمونه](examples/01-btc-signal/contact-sheet.png)

`examples/01-btc-signal/cryptoyar-btc-signal.mp4` — ۱۰۸۰×۱۹۲۰، ۳۰fps، ۱۰ ثانیه.

## به‌روزرسانی
```bash
bash scripts/install-skills.sh        # دریافت آخرین نسخه‌ی اسکیل‌ها
node build/gen.mjs && node build/shoot.mjs   # بازسازی چیت‌شیت‌ها (shoot نیاز به playwright دارد)
```

## لایسنس‌ها
هر اسکیل لایسنس ریپوی اصلی خود را دارد (MIT / Apache-2.0 / BSD / Unlicense). فونت Vazirmatn: OFL. Remotion برای تیم‌های بالای ۳ نفر لایسنس شرکتی می‌خواهد.

</div>
