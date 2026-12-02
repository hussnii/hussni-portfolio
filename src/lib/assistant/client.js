import { answerLocally, linksForQuestion } from "./localGuide.js";

/**
 * Talks to the server-side assistant endpoint (`/api/chat`).
 *
 * The endpoint is the only place an AI key can live: this module never sees one
 * and the browser never receives it. When the endpoint is missing, unconfigured,
 * or unreachable, callers fall back to the grounded local guide and the UI says
 * so — no request is ever presented as a live AI answer when it is not.
 */

const ENDPOINT = "/api/chat";
const TIMEOUT_MS = 25000;
const HISTORY_LIMIT = 8;
const MESSAGE_LIMIT = 1000;

async function readJson(response) {
  const type = response.headers.get("content-type") || "";
  if (!type.includes("application/json")) return null;
  try {
    return await response.json();
  } catch {
    return null;
  }
}

/** Best-effort capability probe so the header can show the true mode. */
export async function fetchAssistantStatus() {
  try {
    const response = await fetch(ENDPOINT, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(6000),
    });
    const data = await readJson(response);
    if (data && data.mode === "live") return "live";
    return "demo";
  } catch {
    return "demo";
  }
}

/**
 * Ask the assistant. Returns a reply plus the mode it actually came from:
 * `live` (a real model answered) or `demo` (the grounded guide answered).
 */
export async function askAssistant(history) {
  const messages = history
    .filter((message) => message.role === "user" || message.role === "assistant")
    .slice(-HISTORY_LIMIT)
    .map((message) => ({
      role: message.role,
      content: String(message.content).slice(0, MESSAGE_LIMIT),
    }));

  const question = [...messages].reverse().find((message) => message.role === "user")?.content ?? "";

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    const data = await readJson(response);

    if (response.ok && data && typeof data.reply === "string" && data.reply.trim()) {
      return {
        status: "live",
        reason: null,
        reply: { text: data.reply.trim(), links: linksForQuestion(question), mode: "live" },
      };
    }

    if (data?.error === "not_configured" || response.status === 503) {
      return { status: "demo", reason: "not_configured" };
    }
    if (response.status === 429) return { status: "demo", reason: "rate_limited" };
    return { status: "demo", reason: data?.error || `HTTP ${response.status}` };
  } catch (error) {
    return { status: "demo", reason: error?.name === "TimeoutError" ? "timeout" : "network" };
  }
}

/** Grounded fallback used for every non-live path. */
export function askGuide(question) {
  return { status: "demo", reply: answerLocally(question) };
}

export const FALLBACK_NOTICES = {
  not_configured: null,
  rate_limited: "Too many questions in a row — answered from the built-in guide. Try again in a minute for a live reply.",
  timeout: "The live assistant timed out, so this answer came from the built-in guide.",
  network: "The live assistant is unreachable right now, so this answer came from the built-in guide.",
  default: "The live assistant didn't respond, so this answer came from the built-in guide.",
};
