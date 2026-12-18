![Telegram to Bale File Transfer Bot](assets/banner.png)
# Telegram to Bale File Transfer Bot

A serverless bot that automatically transfers files sent to a Telegram bot to your private Bale chat using Cloudflare Workers.

## Features
- Automatic file forwarding from Telegram to Bale.
- Serverless hosting with Cloudflare Workers.
- Private chat destination.
- Owner-only access.

## Credits
- **Author & Maintainer:** Sabutizer
- **AI-assisted development and documentation:** ChatGPT (OpenAI)

## Copyright
Copyright © 2026 Sabutizer. All rights reserved.

---

# ربات انتقال فایل از تلگرام به بله

رباتی بدون نیاز به سرور دائمی که فایل‌های ارسال‌شده به ربات تلگرام را به گفت‌وگوی خصوصی شما در بله منتقل می‌کند.

## امکانات
- انتقال خودکار فایل از تلگرام به بله
- میزبانی با Cloudflare Workers
- ارسال به گفت‌وگوی خصوصی
- محدودیت دسترسی به مالک ربات

## عوامل پروژه
- **سازنده و توسعه‌دهنده:** Sabutizer
- **مشارکت هوش مصنوعی در توسعه و مستندسازی:** ChatGPT (OpenAI)

## حق نشر
© ۲۰۲۶ Sabutizer. تمامی حقوق محفوظ است.
## Documentation

## 🇮🇷 راهنمای راه‌اندازی فارسی

<details>
<summary>برای مشاهده راهنمای کامل کلیک کنید</summary>

### پیش‌نیازها
- حساب تلگرام
- حساب بله
- توکن ربات تلگرام
- توکن ربات بله
- حساب Cloudflare

### ۱. ساخت ربات تلگرام
1. وارد [@BotFather](https://t.me/BotFather) شوید.
2. دستور `/newbot` را ارسال کنید.
3. مراحل ساخت ربات را دنبال کنید.
4. توکن ربات را در مکانی امن ذخیره کنید.

### ۲. ساخت ربات بله
1. از روش رسمی ساخت ربات در بله استفاده کنید.
2. توکن ربات خود را دریافت کنید.
3. توکن را محرمانه نگه دارید.

### ۳. استقرار روی Cloudflare Workers
1. وارد [Cloudflare](https://dash.cloudflare.com/) شوید.
2. به بخش **Workers & Pages** بروید.
3. یک Worker جدید بسازید.
4. محتوای فایل `src/worker.js` را در ویرایشگر قرار دهید.
5. Worker را Deploy کنید.

### ۴. تنظیم متغیرهای محیطی

متغیرهای زیر را در تنظیمات Worker اضافه کنید:

| نام متغیر | نوع |
|---|---|
| `TELEGRAM_BOT_TOKEN` | Secret |
| `BALE_BOT_TOKEN` | Secret |
| `BALE_CHAT_ID` | Variable |
| `WEBHOOK_SECRET` | Secret |
| `TELEGRAM_OWNER_ID` | Variable |

**توجه:** توکن‌ها و اطلاعات محرمانه را در GitHub منتشر نکنید.

### ۵. تنظیم Webhook تلگرام

آدرس Webhook باید به شکل زیر باشد:

`https://YOUR-WORKER.workers.dev/telegram-webhook`

به‌جای `YOUR-WORKER` آدرس Worker خودتان را قرار دهید.

Secret مربوط به Webhook باید با مقدار `WEBHOOK_SECRET` یکسان باشد.

### ۶. آزمایش ربات
1. وارد گفت‌وگوی ربات تلگرام شوید.
2. دستور `/start` را ارسال کنید.
3. دستور `/id` را ارسال کنید.
4. شناسه دریافتی را در `TELEGRAM_OWNER_ID` قرار دهید.
5. یک فایل آزمایشی کوچک ارسال کنید.
6. دریافت فایل در گفت‌وگوی خصوصی بله را بررسی کنید.

### محدودیت‌ها
نسخه فعلی از API استاندارد دانلود فایل تلگرام استفاده می‌کند که محدودیت دانلود ۲۰ مگابایتی دارد. محدودیت‌های Cloudflare و بله نیز ممکن است اعمال شوند.

</details>

## 🇬🇧 English Setup Guide

<details>
<summary>Click to expand the English installation guide</summary>

### Requirements
- Telegram account
- Bale account
- Telegram bot token
- Bale bot token
- Cloudflare account

### 1. Create a Telegram bot
1. Open [@BotFather](https://t.me/BotFather).
2. Send `/newbot`.
3. Follow the instructions.
4. Save your bot token securely.

### 2. Create a Bale bot
1. Use Bale's supported bot creation process.
2. Obtain your bot token.
3. Keep it private.

### 3. Deploy to Cloudflare Workers
1. Sign in to [Cloudflare](https://dash.cloudflare.com/).
2. Open **Workers & Pages**.
3. Create a Worker.
4. Copy the contents of `src/worker.js` into its editor.
5. Deploy the Worker.

### 4. Configure environment variables

| Variable | Type |
|---|---|
| `TELEGRAM_BOT_TOKEN` | Secret |
| `BALE_BOT_TOKEN` | Secret |
| `BALE_CHAT_ID` | Variable |
| `WEBHOOK_SECRET` | Secret |
| `TELEGRAM_OWNER_ID` | Variable |

Never publish actual credentials.

### 5. Configure the Telegram webhook

Your webhook URL should be:

`https://YOUR-WORKER.workers.dev/telegram-webhook`

Configure the webhook secret to match `WEBHOOK_SECRET`.

### 6. Test the bot
1. Send `/start` to your Telegram bot.
2. Send `/id` and configure the returned ID as `TELEGRAM_OWNER_ID`.
3. Send a small test file.
4. Check your private Bale chat.

### Limitations
The current implementation uses Telegram's standard Bot API download endpoint, which has a 20 MB download limit. Cloudflare and Bale limits may also apply.

</details>

