import { buildLeadText } from "@/lib/leadText";

// Sends a Telegram message to you (and anyone else you add) for every form
// submission. Free, reliable and instant. Server-only.
//
// Needs two environment variables:
//   TELEGRAM_BOT_TOKEN  the token BotFather gives you
//   TELEGRAM_CHAT_ID    your chat ID. For several people or a group, separate
//                       the IDs with commas, e.g. "123456789,-1001234567890"

export async function sendTelegramNotification(lead) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatIds = (process.env.TELEGRAM_CHAT_ID || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  if (!token || chatIds.length === 0) {
    console.error("Telegram not configured (TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID), skipping.");
    return { skipped: true };
  }

  const text = buildLeadText(lead);
  const results = await Promise.all(
    chatIds.map(async (chatId) => {
      try {
        const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
        });
        if (!res.ok) {
          const body = await res.text().catch(() => "");
          console.error(`Telegram send failed for chat ${chatId}:`, res.status, body);
          return false;
        }
        return true;
      } catch (err) {
        console.error(`Telegram send threw for chat ${chatId}:`, err);
        return false;
      }
    })
  );
  return results.some(Boolean) ? { ok: true } : { error: true };
}
