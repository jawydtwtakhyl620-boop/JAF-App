import express from "express";
import { config, normalizeNumber } from "./config.js";
import { extractMessages, markRead, sendText, verifySignature } from "./whatsapp.js";
import { reply } from "./assistant.js";
import { clearHistory, isPaused, listOrders, listPaused, setPaused } from "./store.js";

const app = express();
app.use(express.json({ verify: (req, _res, buf) => (req.rawBody = buf) }));

const seen = new Set(); // WhatsApp may deliver the same message more than once
const queues = new Map(); // one message at a time per customer

export function shouldAnswer(number) {
  if (config.blockedNumbers.includes(number)) return false;
  if (config.allowedNumbers.length && !config.allowedNumbers.includes(number)) return false;
  return !isPaused(number);
}

// Commands the owner can send to the shop's WhatsApp number from OWNER_NUMBER.
async function handleOwnerCommand(text) {
  const [cmd, arg] = text.trim().split(/\s+/);
  const number = normalizeNumber(arg);
  switch (cmd.toLowerCase()) {
    case "#stop":
      if (!number) return "مثال: #stop 93700000000";
      setPaused(number, true);
      return `ربات برای +${number} خاموش شد. حالا خودتان جواب بدهید.`;
    case "#start":
      if (!number) return "مثال: #start 93700000000";
      setPaused(number, false);
      return `ربات برای +${number} دوباره روشن شد.`;
    case "#reset":
      if (!number) return "مثال: #reset 93700000000";
      clearHistory(number);
      return `گفتگوی +${number} پاک شد.`;
    case "#paused":
      return listPaused().length ? listPaused().map((n) => `+${n}`).join("\n") : "هیچ مشتری خاموش نیست.";
    case "#orders": {
      const last = listOrders().slice(-10);
      if (!last.length) return "هنوز سفارشی نیست.";
      return last.map((o) => `${o.id} | ${o.customer_name} | ${o.total} | ${o.created_at.slice(0, 10)}`).join("\n");
    }
    default:
      return "دستورها:\n#stop شماره — ربات برای این مشتری خاموش\n#start شماره — دوباره روشن\n#reset شماره — پاک کردن گفتگو\n#paused — لیست خاموش‌ها\n#orders — ۱۰ سفارش آخر";
  }
}

async function handleMessage(msg) {
  const from = normalizeNumber(msg.from);

  if (from === config.ownerNumber && msg.text.startsWith("#")) {
    await sendText(from, await handleOwnerCommand(msg.text));
    return;
  }
  if (!shouldAnswer(from)) return;

  await markRead(msg.id);
  if (msg.type !== "text" && msg.type !== "button") {
    await sendText(from, "سلام! لطفاً سوال خود را به صورت متن بنویسید تا کمک کنم. 🙏");
    return;
  }
  const answer = await reply({ number: from, name: msg.name }, msg.text);
  if (answer) await sendText(from, answer);
}

function enqueue(msg) {
  const prev = queues.get(msg.from) || Promise.resolve();
  const next = prev
    .then(() => handleMessage(msg))
    .catch((err) => console.error("Error handling message from", msg.from, err))
    .finally(() => {
      if (queues.get(msg.from) === next) queues.delete(msg.from);
    });
  queues.set(msg.from, next);
}

// Meta calls this once when you save the webhook URL.
app.get("/webhook", (req, res) => {
  if (req.query["hub.mode"] === "subscribe" && req.query["hub.verify_token"] === config.verifyToken) {
    return res.status(200).send(req.query["hub.challenge"]);
  }
  res.sendStatus(403);
});

app.post("/webhook", (req, res) => {
  if (!verifySignature(req.rawBody || Buffer.alloc(0), req.get("x-hub-signature-256"))) {
    return res.sendStatus(401);
  }
  res.sendStatus(200); // answer Meta fast, then work in the background
  for (const msg of extractMessages(req.body)) {
    if (seen.has(msg.id)) continue;
    seen.add(msg.id);
    if (seen.size > 5000) seen.delete(seen.values().next().value);
    enqueue(msg);
  }
});

app.get("/", (_req, res) => res.send("JAF WhatsApp bot is running"));

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop())) {
  const missing = ["WHATSAPP_TOKEN", "WHATSAPP_PHONE_NUMBER_ID", "WHATSAPP_VERIFY_TOKEN"].filter((k) => !process.env[k]);
  if (missing.length) console.warn("Missing settings:", missing.join(", "));
  if (!config.appSecret) console.warn("WHATSAPP_APP_SECRET is not set: webhook signatures are NOT checked.");
  app.listen(config.port, () => console.log(`Bot listening on port ${config.port}`));
}

export { app };
