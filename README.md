# Yoga Chitta · یوگا چیتّا

وب‌سایت دوزبانه‌ی (فارسی / English) مهدیه، مربی یوگای هاتا.
Bilingual personal-brand website for Mahdie, Hatha yoga teacher.

## ساختار / Structure

```
index.html          سایت آماده‌ی انتشار (خروجی build)  · built, deploy-ready page
images/             عکس‌ها (webp) و آیکون‌ها              · photos and brand icons
site.webmanifest
src/
  template.html     HTML + CSS
  script.js         منطق سایت، متن‌های انگلیسی، شماره‌ی واتساپ · logic, EN copy, WhatsApp number
  articles.js       ۴۹ مقاله‌ی کتابخانه                 · the 49 journal articles
  build.py          ساخت index.html از src             · builds index.html from src
brand/              لوگو و آیکون‌ها (SVG / PNG)          · logo kit
```

## ویرایش و ساخت / Edit & build

فقط فایل‌های `src/` را ویرایش کنید، بعد:
Edit only the files in `src/`, then run:

```bash
python3 src/build.py            # index.html
python3 src/build.py --preview  # + dist/preview.html (single file, images embedded)
```

- شماره‌ی واتساپ: `const WA` در `src/script.js`
- متن فارسی داخل `src/template.html` است و متن انگلیسی در دیکشنری `EN` در `src/script.js`.
- مقاله‌ها در `src/articles.js` (هر مقاله `fa` و `en` دارد).

## انتشار / Deploy

سایت کاملاً استاتیک است؛ کل پوشه را روی هر هاست استاتیک بگذارید.
Static site: upload the repo root (`index.html`, `images/`, `site.webmanifest`) to any static host.

GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.

## نکته‌ها / Notes

- فونت‌ها از Google Fonts بارگذاری می‌شوند (Markazi Text، Estedad، Gulzar، Newsreader). برای کاربران داخل ایران بهتر است فونت‌ها روی همان هاست قرار بگیرند.
- هنوز لازم است: لینک کانال یوتیوب، تأیید محتوای بیو و یادداشت‌ها توسط مهدیه.
