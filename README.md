# Electrical-notes
سایت شخصی یادداشت‌ها، تجربه‌ها و یافته‌های مهندسی برق — ساخته‌شده با Hugo.

این پروژه یک قالب ساده و آماده برای نوشتن و انتشار مقالات فنی به زبان فارسی است. طراحی RTL دارد، تم روشن/تاریک پشتیبانی می‌کند و جست‌وجوی ساده روی مقالات دارد.

## ویژگی‌ها

- طراحی راست‌چین (RTL) و مناسب محتوای فارسی
- تم روشن و تاریک
- جست‌وجوی ساده مقالات
- آماده انتشار روی GitHub Pages با GitHub Actions
- ساختار تمیز برای افزودن مقالات جدید

## پیش‌نیاز

- [Git](https://git-scm.com/)
- [Hugo Extended](https://gohugo.io/installation/) (نسخه Extended لازم است)

## کلون و اجرا

```bash
# کلون کردن پروژه
git clone https://github.com/YOUR-USERNAME/yaddasht-bargh.git
cd yaddasht-bargh

# اجرای سرور توسعه
hugo server
```

سپس مرورگر را باز کنید و به آدرس زیر بروید:

```
http://localhost:1313
```

## افزودن مقاله جدید

```bash
hugo new articles/my-article.md
```

فایل ایجادشده را در مسیر `content/articles/` ویرایش کنید.  
برای انتشار مقاله، مقدار `draft: true` را حذف کنید یا آن را `false` بگذارید.

## انتشار روی GitHub Pages

1. یک مخزن جدید در GitHub بسازید و این پروژه را push کنید.
2. در تنظیمات مخزن → **Settings → Pages**، منبع (Source) را روی **GitHub Actions** قرار دهید.
3. مقدار `baseURL` در فایل `hugo.toml` را با آدرس واقعی سایت خود هماهنگ کنید (مثلاً `https://YOUR-USERNAME.github.io/yaddasht-bargh/`).
4. روی branch `main` پوش کنید تا workflow به‌صورت خودکار سایت را بسازد و منتشر کند.

## ساختار پروژه

```
├── content/          # محتوای سایت (مقالات)
├── layouts/          # قالب‌های HTML
├── static/           # فایل‌های CSS و JS
├── hugo.toml         # تنظیمات Hugo
└── .github/workflows # Workflow انتشار خودکار
```

## لایسنس

این پروژه آزاد است. می‌توانید کلون کنید، تغییر دهید و برای پروژه‌های شخصی یا آموزشی خود استفاده کنید.
