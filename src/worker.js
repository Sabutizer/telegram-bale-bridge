export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Check that the Worker is online
    if (request.method === "GET" && url.pathname === "/") {
      return new Response("Telegram to Bale bridge is online!", {
        status: 200,
      });
    }

    // Telegram webhook endpoint
    if (request.method !== "POST" || url.pathname !== "/telegram-webhook") {
      return new Response("Not Found", { status: 404 });
    }

    // Validate required environment variables
    const required = [
      "TELEGRAM_BOT_TOKEN",
      "BALE_BOT_TOKEN",
      "BALE_CHAT_ID",
      "WEBHOOK_SECRET",
      "TELEGRAM_OWNER_ID",
    ];

    for (const key of required) {
      if (!env[key]) {
        return new Response(`Missing configuration: ${key}`, {
          status: 500,
        });
      }
    }

    // Verify Telegram webhook secret
    const secret = request.headers.get(
      "X-Telegram-Bot-Api-Secret-Token"
    );

    if (secret !== env.WEBHOOK_SECRET) {
      return new Response("Unauthorized", { status: 401 });
    }

    try {
      const update = await request.json();
      const message = update.message;

      if (!message) {
        return new Response("OK");
      }

      const chatId = message.chat.id;
      const userId = String(message.from?.id || "");
      const text = message.text || "";

      // Telegram API helper
      async function telegram(method, body) {
        const response = await fetch(
          `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/${method}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          }
        );

        return response.json();
      }

      // /start command
      if (text === "/start") {
        await telegram("sendMessage", {
          chat_id: chatId,
          text: "Bot is online. Send me a file to forward it to Bale.",
        });

        return new Response("OK");
      }

      // /id command
      if (text === "/id") {
        await telegram("sendMessage", {
          chat_id: chatId,
          text: `Your Telegram ID: ${userId}`,
        });

        return new Response("OK");
      }

      // Only allow the configured owner to transfer files
      if (userId !== String(env.TELEGRAM_OWNER_ID)) {
        return new Response("OK");
      }

      // Find the file in the incoming Telegram message
      let fileId;
      let fileName = "telegram-file";
      let caption = message.caption || "";

      if (message.document) {
        fileId = message.document.file_id;
        fileName = message.document.file_name || fileName;
      } else if (message.video) {
        fileId = message.video.file_id;
        fileName = "video.mp4";
      } else if (message.audio) {
        fileId = message.audio.file_id;
        fileName = message.audio.file_name || "audio.mp3";
      } else if (message.voice) {
        fileId = message.voice.file_id;
        fileName = "voice.ogg";
      } else if (message.animation) {
        fileId = message.animation.file_id;
        fileName = "animation.mp4";
      } else if (message.video_note) {
        fileId = message.video_note.file_id;
        fileName = "video-note.mp4";
      } else if (message.photo?.length) {
        const photo = message.photo[message.photo.length - 1];
        fileId = photo.file_id;
        fileName = "photo.jpg";
      }

      if (!fileId) {
        return new Response("OK");
      }

      // Get Telegram file information
      const fileInfo = await telegram("getFile", {
        file_id: fileId,
      });

      if (!fileInfo.ok) {
        throw new Error("Telegram getFile failed");
      }

      // Telegram Bot API download limit
      if (fileInfo.result.file_size > 20 * 1024 * 1024) {
        await telegram("sendMessage", {
          chat_id: chatId,
          text: "This file exceeds the Telegram Bot API download limit (20 MB).",
        });

        return new Response("OK");
      }

      // Download file from Telegram
      const fileUrl =
        `https://api.telegram.org/file/bot${env.TELEGRAM_BOT_TOKEN}/` +
        fileInfo.result.file_path;

      const fileResponse = await fetch(fileUrl);

      if (!fileResponse.ok) {
        throw new Error("Telegram file download failed");
      }

      const fileBlob = await fileResponse.blob();

      // Prepare multipart upload for Bale
      const form = new FormData();

      form.append("chat_id", env.BALE_CHAT_ID);
      form.append("document", fileBlob, fileName);

      if (caption) {
        form.append("caption", caption);
      }

      // Send file to Bale
      const baleResponse = await fetch(
        `https://tapi.bale.ai/bot${env.BALE_BOT_TOKEN}/sendDocument`,
        {
          method: "POST",
          body: form,
        }
      );

      const baleResult = await baleResponse.json();

      if (!baleResponse.ok || baleResult.ok === false) {
        throw new Error("Bale upload failed");
      }

      // Confirm successful transfer
      await telegram("sendMessage", {
        chat_id: chatId,
        text: "File successfully forwarded to Bale!",
      });

      return new Response("OK");

    } catch (error) {
      console.error("Transfer error:", error.message);
      return new Response("Internal Server Error", { status: 500 });
    }
  },
};
