import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabaseServer";

// Receives bookings from the Prelims Mastery one-time 1-on-1 session form,
// sends a clean Telegram alert, and also saves the lead to the admin list
// (best effort). Returns { ok: true } if the enquiry reached you by at least
// one route, otherwise { ok: false } with status 500.

const clean = (v, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

async function sendTelegram(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatIds = (process.env.TELEGRAM_CHAT_ID || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (!token || chatIds.length === 0) {
    console.error("Telegram not configured (TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID).");
    return false;
  }
  const results = await Promise.all(
    chatIds.map(async (chatId) => {
      try {
        const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
        });
        if (!res.ok) {
          console.error(`Telegram send failed for chat ${chatId}:`, res.status, await res.text().catch(() => ""));
          return false;
        }
        return true;
      } catch (err) {
        console.error(`Telegram send threw for chat ${chatId}:`, err);
        return false;
      }
    })
  );
  return results.some(Boolean);
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (body?.website) return NextResponse.json({ ok: true });

  const name = clean(body?.name, 100);
  const whatsapp = clean(body?.whatsapp, 30);
  const profile = clean(body?.profile);
  const attempt = clean(body?.attempt);
  const mode = clean(body?.mode);
  const priority = clean(body?.priority);

  if (!name || whatsapp.replace(/\D/g, "").length < 10) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const text = [
    "New 1-on-1 session booking: Prelims Mastery",
    "",
    `Name: ${name}`,
    `WhatsApp: ${whatsapp}`,
    `Profile: ${profile || "-"}`,
    `Target attempt: ${attempt || "-"}`,
    `Session mode: ${mode || "-"}`,
    `Biggest priority: ${priority || "-"}`,
  ].join("\n");

  const [telegramOk, savedOk] = await Promise.all([
    sendTelegram(text),
    (async () => {
      try {
        const supabase = getSupabaseServerClient();
        const { error } = await supabase.from("leads").insert({
          name,
          email: null,
          phone: whatsapp,
          stage: profile || null,
          message: `Target: ${attempt || "-"} | Mode: ${mode || "-"} | Priority: ${priority || "-"}`,
          source: "prelims-mastery-session",
        });
        if (error) {
          console.error("Supabase insert error:", error);
          return false;
        }
        return true;
      } catch (err) {
        console.error("Lead save failed:", err);
        return false;
      }
    })(),
  ]);

  if (telegramOk || savedOk) return NextResponse.json({ ok: true });
  return NextResponse.json({ ok: false }, { status: 500 });
}
