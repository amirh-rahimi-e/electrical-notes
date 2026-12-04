---
title: "نصب Siemens LOGO! Soft Comfort روی Linux (Ubuntu)"
date: 2026-11-29
lastmod: 2026-12-04
description: "راهنمای نصب و اجرای نرم‌افزار Siemens LOGO! Soft Comfort روی اوبونتو با استفاده از Wine"
categories: ["راهنما"]
tags: ["linux", "siemens", "automation", "wine"]
slug: "how-to-install-siemens-logo-soft-in-ubuntu"
draft: false
---


### 1\. نصب Wine

ابتدا پکیج‌های سیستم رو Update می‌کنیم:

```bash
sudo apt update && sudo apt upgrade
```

### سپس Wine و پکیج‌های موردنیاز رو نصب می‌کنیم:

```bash
sudo apt install wine wine64 wine32 fonts-wine
```

برای بررسی نصب:

```bash
wine --version
```

در اولین اجرا، تنظیمات اولیه Wine رو انجام می‌دیم:

```bash
winecfg
```

### 2\. نصب پکیج‌های گرافیکی و Font

برای رفع مشکل نمایش متن‌ها به شکل مربع یا کاراکترهای نامفهوم، می‌تونیم Winetricks و Fontهای موردنیاز رو نصب کنیم.

ابتدا Winetricks:

```bash
sudo apt install winetricks
```

سپس Fontهای پایه:

```bash
winetricks corefonts
```

Winetricks برای نصب Fontها و برخی Componentهای موردنیاز برنامه‌های Windows در Wine استفاده می‌شه. manage virtual Windows environments using Wine +1

### 3\. استخراج فایل‌های ZIP و RAR

اگر فایل دانلودشده ZIP یا RAR بود، ابتدا ابزارهای استخراج رو نصب کنید:

```bash
sudo apt install unzip unrar
```

برای استخراج ZIP:

```bash
unzip filename.zip
```

برای استخراج RAR:

```bash
unrar x filename.rar
```

به‌جای `filename` نام فایل دانلودشده رو قرار بدید.

### 4\. دانلود و نصب LOGO! Soft Comfort نسخه 8.0

نسخه 8.0 نرم‌افزار LOGO! Soft Comfort رو دانلود کنید. من فایل نصب رو از سایت `simaticcontrol.com` دریافت کردم.

بعد از دانلود، فایل رو Extract کنید و وارد پوشه استخراج‌شده بشید. بسته نصب مناسب (32-bit یا 64-bit) رو انتخاب کنید.

در پوشه‌ای که فایل `Setup.exe` قرار داره، ترمینال رو باز کنید و دستور زیر رو اجرا کنید:

```bash
wine Setup.exe
```

صفحه نصب باز می‌شه. مراحل نصب رو دنبال کنید و موارد موردنیاز رو تأیید کنید.

وقتی به مرحله انتخاب محل نصب رسیدید، یک مسیر دلخواه انتخاب کنید؛ مثلاً یک مسیر داخل Home Directory.

پس از تأیید مراحل، نصب نسخه اصلی انجام می‌شه.

### 5\. نصب Upgrade برای ارتقای نسخه

حالا می‌تونید فایل Upgrade نسخه بالاتر LOGO! Soft Comfort رو دانلود کنید.

فایل رو Extract کنید و همون بسته 32-bit یا 64-bit رو انتخاب کنید که در مرحله نصب نسخه اصلی انتخاب کرده بودید.

در پوشه‌ای که `Setup.exe` قرار داره، مجدداً دستور زیر رو اجرا کنید:

```bash
wine Setup.exe
```

صفحه نصب Upgrade باز می‌شه. در مرحله انتخاب محل نصب، باید مسیر نصب نسخه قبلی رو وارد کنید.

### 6\. پیدا کردن مسیر نصب در Wine

برای نمایش فایل‌ها و پوشه‌های مخفی در Ubuntu، داخل File Manager از کلیدهای زیر استفاده کنید:

`Ctrl + H`

با این کار فایل‌های مخفی نمایش داده می‌شن. سپس وارد پوشه `.wine` بشید و مسیر نصب رو پیدا کنید.

برای مثال:

```text
.wine
└── drive_c
    └── Program Files
        └── Siemens
            └── LOGO! ...
```

ممکنه مسیر دقیق با توجه به محل نصب انتخابی شما متفاوت باشه.

بعد از پیدا کردن پوشه نصب LOGO! Soft Comfort، مسیر کامل اون رو کپی کنید و در مرحله انتخاب محل نصب Upgrade وارد کنید.

پس از تأیید مسیر و ادامه مراحل نصب، Upgrade هم نصب می‌شه و می‌تونید از نسخه ارتقایافته نرم‌افزار استفاده کنید.

نکته: سازگاری نرم‌افزارهای صنعتی قدیمی با Wine ممکنه بسته به نسخه Ubuntu، Wine و خود نرم‌افزار متفاوت باشه؛ بنابراین ممکنه بعضی مراحل یا Component ها نیاز به تنظیمات بیشتری داشته باشن.
