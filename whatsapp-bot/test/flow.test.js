// End-to-end test with a fake Claude API and a fake WhatsApp API (nothing real is called).
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const sent = [];
let claudeCalls = 0;

// Fake Claude: first call asks to save an order, second call answers with text.
const fakeClaude = http.createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    claudeCalls++;
    const reqJson = JSON.parse(body);
    const last = reqJson.messages.at(-1);
    const hasToolResult = Array.isArray(last.content) && last.content.some((b) => b.type === "tool_result");
    const content = hasToolResult
      ? [{ type: "text", text: "سفارش شما ثبت شد ✅" }]
      : [{ type: "tool_use", id: "tu_1", name: "save_order", input: {
          customer_name: "Ahmad", address: "Kabul", total: 1100, notes: "",
          items: [{ product_id: "P001", name: "Sample 1", quantity: 2, unit_price: 500 }] } }];
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({
      id: "msg_1", type: "message", role: "assistant", model: reqJson.model, content,
      stop_reason: hasToolResult ? "end_turn" : "tool_use", stop_details: null,
      usage: { input_tokens: 1, output_tokens: 1 },
    }));
  });
});

let server, base, mod;
const SECRET = "test-secret";

before(async () => {
  await new Promise((r) => fakeClaude.listen(0, r));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "jafbot-"));
  Object.assign(process.env, {
    ANTHROPIC_API_KEY: "test", ANTHROPIC_BASE_URL: `http://127.0.0.1:${fakeClaude.address().port}`,
    WHATSAPP_TOKEN: "t", WHATSAPP_PHONE_NUMBER_ID: "123", WHATSAPP_VERIFY_TOKEN: "verifyme",
    WHATSAPP_APP_SECRET: SECRET, OWNER_NUMBER: "93700000001", BLOCKED_NUMBERS: "93700000009",
  });
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, opts) => {
    if (String(url).startsWith("https://graph.facebook.com")) {
      const b = JSON.parse(opts.body);
      if (b.type === "text") sent.push({ to: b.to, text: b.text.body });
      return new Response("{}", { status: 200 });
    }
    return realFetch(url, opts);
  };
  const { config } = await import("../src/config.js");
  config.dataDir = dir; // keep test data out of the project
  mod = await import("../src/server.js");
  server = mod.app.listen(0);
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => { server?.close(); fakeClaude.close(); });

const payload = (from, text) => ({ entry: [{ changes: [{ value: {
  contacts: [{ wa_id: from, profile: { name: "Ahmad" } }],
  messages: [{ id: crypto.randomUUID(), from, type: "text", text: { body: text } }] } }] }] });

async function post(body, secret = SECRET) {
  const raw = JSON.stringify(body);
  const sig = "sha256=" + crypto.createHmac("sha256", secret).update(raw).digest("hex");
  return fetch(`${base}/webhook`, { method: "POST", body: raw,
    headers: { "content-type": "application/json", "x-hub-signature-256": sig } });
}
const settle = () => new Promise((r) => setTimeout(r, 300));

test("webhook verification", async () => {
  const ok = await fetch(`${base}/webhook?hub.mode=subscribe&hub.verify_token=verifyme&hub.challenge=42`);
  assert.equal(await ok.text(), "42");
  const bad = await fetch(`${base}/webhook?hub.mode=subscribe&hub.verify_token=wrong&hub.challenge=42`);
  assert.equal(bad.status, 403);
});

test("rejects bad signature", async () => {
  assert.equal((await post(payload("93700000002", "hi"), "wrong")).status, 401);
});

test("customer order: reply to customer and notify owner", async () => {
  sent.length = 0;
  assert.equal((await post(payload("93700000002", "2 of product 1 please"))).status, 200);
  await settle();
  assert.equal(claudeCalls, 2);
  assert.ok(sent.find((m) => m.to === "93700000002" && m.text.includes("ثبت شد")));
  assert.ok(sent.find((m) => m.to === "93700000001" && m.text.includes("سفارش جدید")));
});

test("blocked number gets no reply", async () => {
  sent.length = 0;
  await post(payload("93700000009", "hello"));
  await settle();
  assert.equal(sent.length, 0);
});

test("owner can pause and resume a customer", async () => {
  sent.length = 0;
  await post(payload("93700000001", "#stop 93700000003"));
  await settle();
  assert.match(sent[0].text, /خاموش/);
  assert.equal(mod.shouldAnswer("93700000003"), false);
  await post(payload("93700000001", "#start 93700000003"));
  await settle();
  assert.equal(mod.shouldAnswer("93700000003"), true);
});
