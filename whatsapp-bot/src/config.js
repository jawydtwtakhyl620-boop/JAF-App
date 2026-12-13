import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(here, "..");

// Load a local .env file if present (no extra dependency needed).
const envFile = path.join(ROOT, ".env");
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const list = (v) =>
  (v || "")
    .split(",")
    .map((s) => normalizeNumber(s))
    .filter(Boolean);

export function normalizeNumber(n) {
  return String(n || "").replace(/[^0-9]/g, "");
}

export const config = {
  port: Number(process.env.PORT || 3000),
  model: process.env.CLAUDE_MODEL || "claude-opus-5-5",
  whatsappToken: process.env.WHATSAPP_TOKEN || "",
  phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID || "",
  verifyToken: process.env.WHATSAPP_VERIFY_TOKEN || "",
  appSecret: process.env.WHATSAPP_APP_SECRET || "",
  graphVersion: process.env.GRAPH_API_VERSION || "v21.0",
  ownerNumber: normalizeNumber(process.env.OWNER_NUMBER),
  allowedNumbers: list(process.env.ALLOWED_NUMBERS),
  blockedNumbers: list(process.env.BLOCKED_NUMBERS),
  dataDir: path.join(ROOT, "data"),
  productsFile: path.join(ROOT, "products.json"),
};

export function loadProducts() {
  // Re-read on every message so price edits take effect without a restart.
  return JSON.parse(fs.readFileSync(config.productsFile, "utf8"));
}
