import { useEffect, useRef, useState } from "react";
import { ArrowUp, Minus, RotateCcw, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { ASSISTANT_SUBTITLE, ASSISTANT_TITLE, SUGGESTIONS } from "../../lib/assistant/knowledge";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, [tabindex]:not([tabindex="-1"])';

function Sparkle({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 3c.5 4.2 3.3 7 7.5 7.5-4.2.5-7 3.3-7.5 7.5-.5-4.2-3.3-7-7.5-7.5C8.7 10 11.5 7.2 12 3Z"
        fill="currentColor"
      />
    </svg>
  );
}

function MessageLinks({ links, onNavigate }) {
  if (!links || links.length === 0) return null;

  return (
    <div className="mt-2.5 flex flex-wrap gap-1.5">
      {links.map((link) =>
        link.href ? (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[var(--border)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)] transition-colors hover:border-[#A5F3FC]/60 hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            {link.label} <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <button
            key={link.to}
            type="button"
            onClick={() => onNavigate(link.to)}
            className="rounded-full border border-[var(--border)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)] transition-colors hover:border-[#A5F3FC]/60 hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            {link.label} <span aria-hidden="true">→</span>
          </button>
        ),
      )}
    </div>
  );
}

/**
 * Phase 8 — assistant panel.
 *
 * A modal dialog in the same interaction grammar as the mobile navigation
 * drawer: focus moves in, Tab stays inside, Escape closes, the page behind is
 * locked, and focus returns to the launcher on close.
 */
export default function AssistantPanel({
  mode = "demo",
  messages,
  pending = false,
  notice = null,
  onSend,
  onReset,
  onMinimize,
  onClose,
}) {
  const [draft, setDraft] = useState("");
  const [showChips, setShowChips] = useState(() => messages.length <= 1);
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const threadRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const isLive = mode === "live";
  const hasThread = messages.length > 1;

  // A reset (or close-and-reopen) returns to the opening state, chips included.
  useEffect(() => {
    if (messages.length <= 1) setShowChips(true);
  }, [messages.length]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll(FOCUSABLE);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !panelRef.current.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !panelRef.current.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  useEffect(() => {
    const thread = threadRef.current;
    if (!thread) return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    thread.scrollTo({ top: thread.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [messages, pending]);

  const submit = (value) => {
    const question = value.trim();
    if (!question || pending) return;
    setDraft("");
    setShowChips(false);
    onSend(question);
  };

  const handleNavigate = (to) => {
    onMinimize();
    if (to.startsWith("/#")) {
      const id = to.slice(2);
      if (location.pathname === "/") {
        const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
        return;
      }
    }
    navigate(to);
  };

  const handleDraftKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submit(draft);
    }
  };

  return (
    <>
      {/* Mobile only: keeps the conversation focused without hiding the page on desktop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-[74] bg-black/50 backdrop-blur-[1px] sm:hidden"
      />

      <section
        ref={panelRef}
        id="assistant-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="assistant-title"
        aria-describedby="assistant-subtitle"
        className="assistant-panel fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom,0px)+1rem)] z-[75] flex max-h-[min(76dvh,36rem)] flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 shadow-[0_30px_90px_-24px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:inset-x-auto sm:right-4 sm:bottom-4 sm:w-[23rem]"
      >
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-[#A5F3FC]/70 to-transparent"
        />

        {/* Header */}
        <header className="flex items-start gap-3 border-b border-[var(--border)] px-4 pt-3.5 pb-3">
          <span
            aria-hidden="true"
            className="relative mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#A5F3FC]/35 text-[#A5F3FC]"
          >
            <Sparkle className="h-4 w-4 drop-shadow-[0_0_6px_rgba(165,243,252,0.6)]" />
          </span>

          <div className="min-w-0 flex-1">
            <h2
              id="assistant-title"
              className="truncate text-[13px] font-semibold tracking-tight text-[var(--fg)]"
            >
              {ASSISTANT_TITLE}
            </h2>
            <p
              id="assistant-subtitle"
              className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-subtle)]"
            >
              {ASSISTANT_SUBTITLE}
            </p>
            <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  isLive ? "bg-[#A5F3FC] shadow-[0_0_6px_#A5F3FC]" : "bg-[var(--fg-subtle)]"
                }`}
              />
              {isLive ? "Live AI" : "Guided demo"}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-0.5">
            {hasThread && (
              <button
                type="button"
                onClick={onReset}
                aria-label="Reset conversation"
                title="Reset conversation"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--fg-subtle)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={onMinimize}
              aria-label="Minimise assistant"
              title="Minimise"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--fg-subtle)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close assistant"
              title="Close"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--fg-subtle)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </header>

        {/* Thread */}
        <div
          ref={threadRef}
          role="log"
          aria-live="polite"
          aria-relevant="additions"
          aria-label="Conversation with Hussnia's AI assistant"
          className="assistant-thread flex-1 space-y-3 overflow-y-auto px-4 py-4"
        >
          {messages.map((message) =>
            message.role === "user" ? (
              <div key={message.id} className="flex justify-end">
                <p className="assistant-message max-w-[85%] break-words rounded-2xl rounded-br-sm bg-[var(--pill-bg)] px-3.5 py-2.5 text-[13px] leading-[1.6] text-[var(--pill-fg)]">
                  {message.content}
                </p>
              </div>
            ) : (
              <div key={message.id} className="assistant-message flex gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1 w-px shrink-0 self-stretch bg-gradient-to-b from-[#A5F3FC]/70 to-transparent"
                />
                <div className="min-w-0">
                  <p className="whitespace-pre-line break-words text-[13px] leading-[1.72] text-[var(--fg-muted)]">
                    {message.content}
                  </p>
                  <MessageLinks links={message.links} onNavigate={handleNavigate} />
                </div>
              </div>
            ),
          )}

          {notice && (
            <p className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-[10px] leading-[1.7] text-[var(--fg-subtle)]">
              {notice}
            </p>
          )}

          {pending && (
            <div className="flex items-center gap-2" aria-label="Assistant is thinking">
              <span aria-hidden="true" className="w-px shrink-0 self-stretch bg-[#A5F3FC]/70" />
              <span className="flex items-center gap-1">
                {[0, 1, 2].map((index) => (
                  <span
                    key={index}
                    className="h-1.5 w-1.5 rounded-full bg-[#A5F3FC] animate-[assistantDot_1.2s_ease-in-out_infinite]"
                    style={{ animationDelay: `${index * 140}ms` }}
                  />
                ))}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
                Thinking
              </span>
            </div>
          )}

          {/* Suggested questions live in the thread so they read as part of the conversation */}
          {showChips && !pending && (
            <div className="space-y-1.5 pt-1">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => submit(suggestion)}
                  className="group flex w-full items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-left text-[12px] leading-snug text-[var(--fg-muted)] transition-all duration-200 hover:border-[#A5F3FC]/50 hover:bg-[var(--surface-hover)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  <span className="min-w-0 break-words">{suggestion}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-mono text-[10px] text-[var(--fg-subtle)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--accent-ink)]"
                  >
                    →
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Composer */}
        <div className="border-t border-[var(--border)] px-3 pt-2 pb-3">
          {!showChips && (
            <button
              type="button"
              onClick={() => setShowChips(true)}
              aria-expanded={showChips}
              aria-label="Show suggested questions"
              className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--fg-subtle)] transition-colors hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              Suggested questions
            </button>
          )}

          <div className="flex items-end gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 transition-colors focus-within:border-[#A5F3FC]/60">
            <label htmlFor="assistant-input" className="sr-only">
              Ask about Hussnia&apos;s work
            </label>
            <textarea
              id="assistant-input"
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleDraftKeyDown}
              rows={1}
              maxLength={1000}
              placeholder="Ask about her work…"
              className="max-h-24 min-h-[24px] w-full resize-none bg-transparent text-[13px] leading-[1.6] text-[var(--fg)] outline-none placeholder:text-[var(--fg-subtle)]"
            />
            <button
              type="button"
              onClick={() => submit(draft)}
              disabled={!draft.trim() || pending}
              aria-label="Send message"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#A5F3FC] text-[#050505] transition-all duration-200 hover:shadow-[0_0_18px_rgba(165,243,252,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:cursor-not-allowed disabled:bg-[var(--border-strong)] disabled:text-[var(--fg-subtle)] disabled:hover:shadow-none"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-1.5 px-0.5 font-mono text-[9px] tracking-[0.08em] text-[var(--fg-subtle)]">
            Enter to send · Shift + Enter for a new line
          </p>
        </div>
      </section>
    </>
  );
}
