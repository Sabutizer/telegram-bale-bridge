import "dotenv/config";

import { TelegramClient } from "teleproto";
import { StoreSession } from "teleproto/sessions";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

const apiId = Number(process.env.TG_API_ID);
const apiHash = process.env.TG_API_HASH;

if (!Number.isInteger(apiId) || apiId <= 0 || !apiHash) {
    console.error("Missing Telegram API credentials.");
    process.exit(1);
}

const rl = createInterface({
    input: stdin,
    output: stdout
});

const session = new StoreSession(".sessions/telegram-user");

const client = new TelegramClient(
    session,
    apiId,
    apiHash,
    { connectionRetries: 5 }
);

try {
    console.log("Connecting to Telegram...");

    await client.start({
        phoneNumber: () =>
            rl.question("Phone number: "),

        password: () =>
            rl.question("Two-step verification password: "),

        phoneCode: (_, info) =>
            rl.question(`Login code (${info?.type}): `),

        emailAddress: () =>
            rl.question("Login email: "),

        emailVerification: () =>
            rl.question("Email verification code: "),

        onError: (error) =>
            console.error("Login error:", error.message)
    });

    const me = await client.getMe();

    console.log("Telegram connection successful!");
    console.log("Account:", me.username || me.id);

} catch (error) {
    console.error("Connection failed:", error.message);
    process.exitCode = 1;

} finally {
    rl.close();
    await client.disconnect();
}
