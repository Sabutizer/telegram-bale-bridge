# Setup Guide (English)

## Requirements
- A Telegram account
- A Bale account
- A Telegram bot token
- A Bale bot token
- A Cloudflare account

## 1. Create your Telegram bot
1. Open [@BotFather](https://t.me/BotFather).
2. Create a new bot using `/newbot`.
3. Copy the bot token and keep it private.

## 2. Create your Bale bot
1. Create a bot through Bale's supported bot management process.
2. Obtain its bot token.
3. Keep the token private.

## 3. Deploy to Cloudflare Workers
1. Sign in to [Cloudflare](https://dash.cloudflare.com/).
2. Open **Workers & Pages**.
3. Create a new Worker.
4. Copy the contents of `src/worker.js` into the Worker editor.
5. Deploy the Worker.

## 4. Configure environment variables

Add these variables in your Worker settings:

| Variable | Type |
|---|---|
| `TELEGRAM_BOT_TOKEN` | Secret |
| `BALE_BOT_TOKEN` | Secret |
| `BALE_CHAT_ID` | Variable |
| `WEBHOOK_SECRET` | Secret |
| `TELEGRAM_OWNER_ID` | Variable |

Never publish actual tokens or secrets in your repository.

## 5. Configure the Telegram webhook

Set the Telegram webhook URL to:

`https://YOUR-WORKER.workers.dev/telegram-webhook`

Use your actual Worker URL and configure the webhook secret to match `WEBHOOK_SECRET`.

## 6. Test the bot
1. Open your Telegram bot.
2. Send `/start`.
3. Send `/id` and configure the returned ID as `TELEGRAM_OWNER_ID`.
4. Send a small test file.
5. Check your private Bale chat.

## Limitations
The current implementation uses Telegram's standard Bot API file download endpoint, which has a 20 MB download limit. Cloudflare and Bale limits may also apply.

## Security
- Never share bot tokens.
- Never commit secrets to GitHub.
- Use Cloudflare Worker secrets for credentials.
- Restrict access to your own Telegram account.
