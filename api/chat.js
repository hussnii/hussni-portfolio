import { SYSTEM_PROMPT } from "../src/lib/assistant/knowledge.js";

/**
 * Phase 8 — assistant endpoint.
 *
 * Runs on Vercel's Edge runtime (also mounted by the Vite dev server, see
 * vite.config.js). The API key is read from the server environment only:
 *
 *   OPENAI_API_KEY   (or AI_API_KEY)  — required for live answers
 *   AI_BASE_URL      — optional, defaults to https://api.openai.com/v1
 *   AI_MODEL         — optional, defaults to gpt-4o-mini
 *
 * With no key the endpoint answers 503 `not_configured` and the UI stays in its
 * clearly labelled guided mode. It never claims a model answered when it did not.
 */

export const config = { runtime: "edge" };

const MAX_BODY_BYTES = 16_000;
const MAX_MESSAGES = 8;
const MAX_MESSAGE_CHARS = 1000;
const MAX_REPLY_CHARS = 2400;
const MAX_OUTPUT_TOKENS = 420;
const PROVIDER_TIMEOUT_MS = 20000;
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 10;

/** Best-effort per-IP throttle. Serverless isolates are ephemeral by design. */
const windows = new Map();

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });

function getApiKey() {
  return (process.env.OPENAI_API_KEY || process.env.AI_API_KEY || "").trim();
}

function clientId(request) {
  const forwarded = request.headers.get("x-forwarded-for") || "";
  const ip =
    forwarded.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    request.headers.get("cf-connecting-ip") ||
    "anonymous";
  // Not a security boundary — just a bucket key, so it is not stored raw.
  let hash = 0;
  for (let i = 0; i < ip.length; i += 1) {
    hash = (hash * 31 + ip.charCodeAt(i)) | 0;
  }
  return String(hash);
}

function isThrottled(id) {
  const now = Date.now();
  const entry = windows.get(id);

  if (!entry || now - entry.start > WINDOW_MS) {
    windows.set(id, { start: now, count: 1 });
    if (windows.size > 500) {
      for (const [key, value] of windows) {
        if (now - value.start > WINDOW_MS) windows.delete(key);
      }
    }
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

function sanitizeMessages(input) {
  if (!Array.isArray(input)) return null;

  const cleaned = input
    .filter(
      (message) =>
        message &&
        (message.role === "user" || message.role === "assistant") &&
        typeof message.content === "string",
    )
    .map((message) => ({
      role: message.role,
      content: message.content.trim().slice(0, MAX_MESSAGE_CHARS),
    }))
    .filter((message) => message.content.length > 0)
    .slice(-MAX_MESSAGES);

  if (cleaned.length === 0) return null;
  if (cleaned[cleaned.length - 1].role !== "user") return null;
  return cleaned;
}

export default async function handler(request) {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
  }

  const apiKey = getApiKey();

  // Capability probe: lets the UI state its real mode instead of guessing.
  if (request.method === "GET") {
    return json({ configured: Boolean(apiKey), mode: apiKey ? "live" : "demo" });
  }

  if (request.method !== "POST") {
    return json({ error: "method_not_allowed" }, 405);
  }

  if (!apiKey) {
    // A 200 keeps the browser console clean: "no key configured" is an expected
    // state, not a failed request. The client still reports it as demo mode.
    return json({ error: "not_configured", mode: "demo", reply: null });
  }

  if (isThrottled(clientId(request))) {
    return json({ error: "rate_limited" }, 429);
  }

  // Bound the body before parsing: the per-field caps below only apply after a
  // parse, so an oversized payload must be refused at the door.
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return json({ error: "payload_too_large" }, 413);
  }

  let raw;
  try {
    raw = await request.text();
  } catch {
    return json({ error: "invalid_body" }, 400);
  }

  if (raw.length > MAX_BODY_BYTES) {
    return json({ error: "payload_too_large" }, 413);
  }

  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json({ error: "invalid_json" }, 400);
  }

  const messages = sanitizeMessages(payload?.messages);
  if (!messages) {
    return json({ error: "invalid_messages" }, 400);
  }

  const baseUrl = (process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/+$/, "");
  const model = (process.env.AI_MODEL || "gpt-4o-mini").trim();

  let providerResponse;
  try {
    providerResponse = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        max_tokens: MAX_OUTPUT_TOKENS,
        temperature: 0.5,
      }),
      signal: AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
    });
  } catch {
    return json({ error: "provider_unreachable", mode: "demo" }, 502);
  }

  if (!providerResponse.ok) {
    // Provider detail stays server-side; the client only needs a sane code.
    return json({ error: `provider_${providerResponse.status}`, mode: "demo" }, 502);
  }

  let data;
  try {
    data = await providerResponse.json();
  } catch {
    return json({ error: "provider_bad_response", mode: "demo" }, 502);
  }

  const reply = data?.choices?.[0]?.message?.content;
  if (typeof reply !== "string" || !reply.trim()) {
    return json({ error: "empty_reply", mode: "demo" }, 502);
  }

  return json({ reply: reply.trim().slice(0, MAX_REPLY_CHARS), mode: "live" });
}
