import fs from "node:fs";
import path from "node:path";
import { config } from "./config.js";

const MAX_HISTORY = 30; // messages kept per customer

const stateFile = path.join(config.dataDir, "state.json");
const ordersFile = path.join(config.dataDir, "orders.json");

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2));
  fs.renameSync(tmp, file);
}

const state = readJson(stateFile, { conversations: {}, paused: [] });
state.conversations ||= {};
state.paused ||= [];

const save = () => writeJson(stateFile, state);

export function getHistory(number) {
  return state.conversations[number] || [];
}

export function appendHistory(number, ...entries) {
  const h = (state.conversations[number] ||= []);
  h.push(...entries);
  // Keep the history short, and always start with a user message.
  while (h.length > MAX_HISTORY || (h.length && h[0].role !== "user")) h.shift();
  save();
}

export function clearHistory(number) {
  delete state.conversations[number];
  save();
}

export const isPaused = (number) => state.paused.includes(number);

export function setPaused(number, paused) {
  state.paused = state.paused.filter((n) => n !== number);
  if (paused) state.paused.push(number);
  save();
}

export const listPaused = () => [...state.paused];

export function saveOrder(order) {
  const orders = readJson(ordersFile, []);
  const id = `ORD-${Date.now().toString(36).toUpperCase()}`;
  const record = { id, created_at: new Date().toISOString(), status: "new", ...order };
  orders.push(record);
  writeJson(ordersFile, orders);
  return record;
}

export const listOrders = () => readJson(ordersFile, []);
