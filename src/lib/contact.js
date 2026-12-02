import { personalInfo } from "../data/portfolioData";

/**
 * Contact delivery.
 *
 * Nothing is sent today: `VITE_CONTACT_ENDPOINT` is unset, so the form reports
 * a delivery-not-connected state instead of a success message. When a real
 * endpoint exists (for example a same-origin `/api/contact` function), setting
 * that variable is the only change required — validation, states, and the
 * mailto fallback all stay as they are.
 */
const ENDPOINT = (import.meta.env?.VITE_CONTACT_ENDPOINT ?? "").trim();

export const isDeliveryConfigured = ENDPOINT.length > 0;

export const CONTACT_EMAIL = personalInfo.links.email;
export const TELEGRAM_URL = personalInfo.links.telegram;
export const TELEGRAM_HANDLE = personalInfo.links.telegramHandle;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const LIMITS = {
  name: { min: 2, max: 80 },
  message: { min: 10, max: 2000 },
};

export function validateTransmission({ name = "", email = "", message = "" }) {
  const errors = {};
  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();

  if (trimmedName.length < LIMITS.name.min) {
    errors.name = "Please add your name (at least 2 characters).";
  } else if (trimmedName.length > LIMITS.name.max) {
    errors.name = "Please keep your name under 80 characters.";
  }

  if (!trimmedEmail) {
    errors.email = "An email address is required so a reply can reach you.";
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = "Enter a valid address, for example you@domain.com.";
  }

  if (trimmedMessage.length < LIMITS.message.min) {
    errors.message = "Please add a little more detail (at least 10 characters).";
  } else if (trimmedMessage.length > LIMITS.message.max) {
    errors.message = "Please keep the message under 2,000 characters.";
  }

  return errors;
}

/** A genuine delivery route: opens the visitor's mail client, prefilled. */
export function buildMailto({ name = "", email = "", message = "" }) {
  const subject = `Portfolio enquiry${name.trim() ? ` from ${name.trim()}` : ""}`;
  const body = [
    message.trim(),
    "",
    `— ${name.trim() || "Visitor"}`,
    email.trim(),
  ].join("\n");

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function sendTransmission(values) {
  if (!isDeliveryConfigured) return { ok: false, reason: "unconfigured" };

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      }),
    });

    if (!response.ok) return { ok: false, reason: `HTTP ${response.status}` };
    return { ok: true };
  } catch (error) {
    return { ok: false, reason: error?.message ?? "network" };
  }
}
