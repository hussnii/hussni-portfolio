import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Send } from "lucide-react";
import { personalInfo } from "../../data/portfolioData";
import { EASE } from "../../lib/motion";
import {
  LIMITS,
  buildMailto,
  isDeliveryConfigured,
  sendTransmission,
  validateTransmission,
} from "../../lib/contact";

const FIELDS = [
  {
    name: "name",
    number: "01",
    label: "Name",
    type: "text",
    autoComplete: "name",
    placeholder: "Your name",
  },
  {
    name: "email",
    number: "02",
    label: "Email",
    type: "email",
    autoComplete: "email",
    inputMode: "email",
    placeholder: "you@domain.com",
  },
  {
    name: "message",
    number: "03",
    label: "Message",
    multiline: true,
    placeholder:
      "What are you building, and what would you like to make better?",
  },
];

const EMPTY = { name: "", email: "", message: "" };

const FIELD_CLASS =
  "mt-2 w-full border-b border-[var(--border-strong)] bg-transparent py-2.5 text-base text-[var(--fg)] placeholder:text-[var(--fg-subtle)] transition-colors duration-200 focus:border-[#A5F3FC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]";

export default function TransmissionForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle");
  const [submitting, setSubmitting] = useState(false);
  const inputs = useRef({});
  const prefersReduced = useReducedMotion();

  const updateField = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);

    if (touched[name]) {
      const fieldErrors = validateTransmission(next);
      setErrors((previous) => ({ ...previous, [name]: fieldErrors[name] }));
    }
  };

  const blurField = (name) => {
    setTouched((previous) => ({ ...previous, [name]: true }));
    const fieldErrors = validateTransmission(values);
    setErrors((previous) => ({ ...previous, [name]: fieldErrors[name] }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = validateTransmission(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });

    const firstInvalid = FIELDS.find((field) => nextErrors[field.name]);
    if (firstInvalid) {
      setStatus("idle");
      inputs.current[firstInvalid.name]?.focus();
      return;
    }

    // No endpoint is configured, so the form says so — it never fakes a send.
    if (!isDeliveryConfigured) {
      setStatus("unconfigured");
      return;
    }

    setSubmitting(true);
    setStatus("sending");
    const result = await sendTransmission(values);
    setSubmitting(false);
    setStatus(result.ok ? "delivered" : "error");
  };

  const mailto = buildMailto(values);
  const messageLength = values.message.trim().length;

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-label="Contact form"
      className="transmission-form border-t border-[var(--border)] pt-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent-ink)]">
          Transmission
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-subtle)]">
          Three fields · No subject line
        </p>
      </div>

      <div className="mt-7 space-y-7">
        {FIELDS.map((field) => {
          const error = errors[field.name];
          const errorId = `contact-${field.name}-error`;
          const shared = {
            id: `contact-${field.name}`,
            name: field.name,
            value: values[field.name],
            required: true,
            "aria-required": "true",
            "aria-invalid": error ? "true" : undefined,
            "aria-describedby": error ? errorId : undefined,
            placeholder: field.placeholder,
            autoComplete: field.autoComplete,
            inputMode: field.inputMode,
            className: `${FIELD_CLASS} ${field.multiline ? "resize-y" : ""}`,
            onChange: (event) => updateField(field.name, event.target.value),
            onBlur: () => blurField(field.name),
            ref: (node) => {
              inputs.current[field.name] = node;
            },
          };

          return (
            <div key={field.name}>
              <div className="flex items-baseline justify-between gap-4">
                <label
                  htmlFor={`contact-${field.name}`}
                  className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--fg-muted)]"
                >
                  <span className="mr-2 text-[var(--fg-subtle)]">
                    {field.number}
                  </span>
                  {field.label}
                </label>
                {field.multiline && (
                  <span className="font-mono text-[10px] tabular-nums text-[var(--fg-subtle)]">
                    {messageLength} / {LIMITS.message.max}
                  </span>
                )}
              </div>

              {field.multiline ? (
                <textarea rows={4} {...shared} />
              ) : (
                <input type={field.type} {...shared} />
              )}

              {error && (
                <p
                  id={errorId}
                  className="contact-error mt-2 font-mono text-[11px] leading-relaxed"
                >
                  {error}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-[17rem] font-mono text-[10px] leading-[1.8] text-[var(--fg-subtle)]">
          {isDeliveryConfigured
            ? "This message is delivered by the site's own endpoint."
            : "Form delivery is not connected yet — nothing is sent from this page."}
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex items-center gap-2 rounded-full bg-[var(--pill-bg)] px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--pill-fg)] transition-colors duration-300 hover:bg-[#A5F3FC] hover:text-[#050505] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Transmitting" : "Send transmission"}
          <Send
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>

      <div aria-live="polite" aria-atomic="true">
        <AnimatePresence initial={false} mode="wait">
          {status === "unconfigured" && (
            <motion.div
              key="unconfigured"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mt-8 border-l-2 border-[#A5F3FC] pl-4"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-ink)]">
                Delivery not connected
              </p>
              <p className="mt-2 max-w-md text-sm leading-[1.8] text-[var(--fg-muted)]">
                This form is not wired to a mail service yet, so your message has
                not been sent. Send it directly instead — both routes below are
                live and reach the same inbox.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={mailto}
                  className="inline-flex items-center gap-2 border-b border-[var(--border-strong)] pb-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--fg)] transition-colors hover:border-[#A5F3FC] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
                >
                  Email me this message
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={personalInfo.links.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border-b border-[var(--border-strong)] pb-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--fg)] transition-colors hover:border-[#A5F3FC] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
                >
                  Telegram {personalInfo.links.telegramHandle}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          )}

          {status === "delivered" && (
            <motion.p
              key="delivered"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mt-8 border-l-2 border-[#A5F3FC] pl-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-ink)]"
            >
              Transmission delivered — thank you.
            </motion.p>
          )}

          {status === "error" && (
            <motion.div
              key="error"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mt-8 border-l-2 border-current pl-4"
            >
              <p className="contact-error font-mono text-[10px] uppercase tracking-[0.22em]">
                Transmission failed
              </p>
              <p className="mt-2 max-w-md text-sm leading-[1.8] text-[var(--fg-muted)]">
                The message could not be delivered. Nothing was lost — try again,
                or send it straight to {" "}
                <a
                  href={mailto}
                  className="border-b border-[var(--border-strong)] text-[var(--fg)] transition-colors hover:border-[#A5F3FC] hover:text-[var(--accent-ink)]"
                >
                  the same inbox by email
                </a>
                .
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
