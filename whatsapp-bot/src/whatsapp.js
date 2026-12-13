import crypto from "node:crypto";
import { config } from "./config.js";

export async function sendText(to, body) {
  const url = `https://graph.facebook.com/${config.graphVersion}/${config.phoneNumberId}/messages`;
  // WhatsApp limits a text message to 4096 characters.
  const chunks = body.match(/[\s\S]{1,4000}/g) || [""];
  for (const text of chunks) {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.whatsappToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ messaging_product: "whatsapp", to, type: "text", text: { body: text } }),
    });
    if (!res.ok) {
      console.error(`WhatsApp send failed (${res.status}):`, await res.text());
      return false;
    }
  }
  return true;
}

export async function markRead(messageId) {
  const url = `https://graph.facebook.com/${config.graphVersion}/${config.phoneNumberId}/messages`;
  await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${config.whatsappToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", status: "read", message_id: messageId }),
  }).catch(() => {});
}

/** Checks the X-Hub-Signature-256 header so only Meta can post to the webhook. */
export function verifySignature(rawBody, header) {
  if (!config.appSecret) return true; // not configured: skip (warned at startup)
  if (!header || !header.startsWith("sha256=")) return false;
  const expected = crypto.createHmac("sha256", config.appSecret).update(rawBody).digest("hex");
  const given = header.slice("sha256=".length);
  return given.length === expected.length && crypto.timingSafeEqual(Buffer.from(given), Buffer.from(expected));
}

/** Pulls the incoming customer messages out of a webhook payload. */
export function extractMessages(payload) {
  const out = [];
  for (const entry of payload?.entry || []) {
    for (const change of entry.changes || []) {
      const value = change.value || {};
      const names = Object.fromEntries((value.contacts || []).map((c) => [c.wa_id, c.profile?.name]));
      for (const m of value.messages || []) {
        out.push({
          id: m.id,
          from: m.from,
          name: names[m.from] || "",
          type: m.type,
          text: m.type === "text" ? m.text?.body || "" : m.type === "button" ? m.button?.text || "" : "",
        });
      }
    }
  }
  return out;
}
