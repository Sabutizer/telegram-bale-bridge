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

# Troubleshooting

<details>
<summary>🇬🇧 English — Common Problems & Solutions</summary>

### 1. Telegram bot does not respond

**Possible causes:**
- The webhook URL is incorrect.
- The Worker has not been deployed.
- The webhook points to the root URL instead of the webhook endpoint.

**Solution:**

Your webhook URL must end with:

`/telegram-webhook`

Example:

`https://YOUR-WORKER.workers.dev/telegram-webhook`

Make sure the Worker is deployed and accessible.

### 2. Webhook returns Unauthorized (401)

**Cause:** The webhook secret sent by Telegram does not match your Cloudflare `WEBHOOK_SECRET`.

**Solution:**
- Check the `WEBHOOK_SECRET` value in Cloudflare.
- Make sure the same secret was used when registering the Telegram webhook.
- Update the webhook configuration if necessary.

### 3. Bot responds to commands but does not forward files

**Possible cause:** Your Telegram user ID does not match `TELEGRAM_OWNER_ID`.

**Solution:**
1. Send `/id` to your bot.
2. Copy the returned Telegram user ID.
3. Set it as `TELEGRAM_OWNER_ID` in Cloudflare.
4. Save the configuration and test again.

### 4. File is not transferred to Bale

**Possible causes:**
- Incorrect Bale bot token.
- Incorrect Bale chat ID.
- Bale upload failure.

**Solution:**
- Verify `BALE_BOT_TOKEN`.
- Verify `BALE_CHAT_ID`.
- Check the Cloudflare Worker logs for errors.
- Make sure your Bale bot can send messages to the destination chat.

### 5. File exceeds the download limit

The current implementation uses Telegram's standard Bot API file download endpoint, which has a 20 MB download limit.

Files exceeding this limit cannot be downloaded by this implementation.

### 6. Bot tokens or secrets were exposed

If a token or webhook secret is accidentally published:

- Regenerate the affected bot token or secret immediately.
- Update the corresponding Cloudflare configuration.
- Never commit credentials to GitHub.

### 7. Worker is online but transfers fail

Check:
- All five environment variables are configured.
- The Worker has been deployed after code changes.
- The webhook points to the correct Worker URL.
- Cloudflare logs for the actual error.

</details>

<details>
<summary>🇮🇷 فارسی — مشکلات رایج و راه‌حل‌ها</summary>

### ۱. ربات تلگرام پاسخ نمی‌دهد

**دلایل احتمالی:**
- آدرس Webhook اشتباه است.
- Worker به‌درستی Deploy نشده است.
- آدرس Webhook به صفحه اصلی Worker اشاره می‌کند، نه مسیر مخصوص Webhook.

**راه‌حل:**

آدرس Webhook باید به این مسیر ختم شود:

`/telegram-webhook`

مثال:

`https://YOUR-WORKER.workers.dev/telegram-webhook`

### ۲. خطای Unauthorized (401)

**دلیل:** مقدار Secret ارسال‌شده توسط تلگرام با `WEBHOOK_SECRET` در Cloudflare مطابقت ندارد.

**راه‌حل:**
- مقدار `WEBHOOK_SECRET` را بررسی کنید.
- مطمئن شوید هنگام ثبت Webhook در تلگرام از همان مقدار استفاده شده است.
- در صورت نیاز Webhook را مجدداً تنظیم کنید.

### ۳. ربات به دستورات پاسخ می‌دهد اما فایل‌ها را منتقل نمی‌کند

**دلیل احتمالی:** شناسه تلگرام شما با مقدار `TELEGRAM_OWNER_ID` یکسان نیست.

**راه‌حل:**
1. دستور `/id` را برای ربات ارسال کنید.
2. شناسه دریافتی را کپی کنید.
3. آن را در متغیر `TELEGRAM_OWNER_ID` در Cloudflare قرار دهید.
4. تنظیمات را ذخیره کرده و مجدداً آزمایش کنید.

### ۴. فایل به بله منتقل نمی‌شود

**دلایل احتمالی:**
- توکن ربات بله اشتباه است.
- شناسه گفت‌وگوی مقصد اشتباه است.
- عملیات آپلود در بله با خطا مواجه شده است.

**راه‌حل:**
- مقدار `BALE_BOT_TOKEN` را بررسی کنید.
- مقدار `BALE_CHAT_ID` را بررسی کنید.
- گزارش خطاهای Cloudflare Worker را بررسی کنید.
- مطمئن شوید ربات بله اجازه ارسال پیام به گفت‌وگوی مقصد را دارد.

### ۵. حجم فایل بیشتر از حد مجاز است

نسخه فعلی از API استاندارد دانلود فایل تلگرام استفاده می‌کند که محدودیت دانلود آن ۲۰ مگابایت است.

در نتیجه فایل‌های بزرگ‌تر از این مقدار با پیاده‌سازی فعلی قابل دانلود نیستند.

### ۶. توکن یا اطلاعات محرمانه منتشر شده است

اگر توکن یا Secret به‌اشتباه در GitHub منتشر شد:

- فوراً توکن یا Secret افشاشده را مجدداً تولید کنید.
- مقدار جدید را در Cloudflare جایگزین کنید.
- هرگز اطلاعات محرمانه را در GitHub قرار ندهید.

### ۷. اگر Worker آنلاین است اما انتقال فایل انجام نمی‌شود

موارد زیر را بررسی کنید:
- هر پنج متغیر محیطی تنظیم شده باشند.
- پس از تغییر کد، Worker مجدداً Deploy شده باشد.
- Webhook به آدرس صحیح Worker اشاره کند.
- گزارش خطاهای Cloudflare را بررسی کنید.

</details>

