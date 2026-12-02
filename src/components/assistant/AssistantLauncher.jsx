/**
 * Phase 8 — floating assistant launcher.
 *
 * Sits above the mobile section dock and inside the safe-area inset, below the
 * custom cursor layer (z-90) so the orbital cursor still reads on top of it.
 * The orb itself is a sparkle inside a rotating ring with a breathing halo —
 * built from the existing ice-blue token, no new colours.
 */
export default function AssistantLauncher({ onOpen, hasThread = false, buttonRef = null }) {
  return (
    <div className="fixed right-4 bottom-[calc(env(safe-area-inset-bottom,0px)+5.5rem)] z-[70] md:right-6 md:bottom-7">
      <div className="group relative flex items-center">
        {/* Purely visual: the button's aria-label already names the action, so
            keeping this out of the accessibility tree avoids a double read. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-full mb-3 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--bg-glass)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 group-focus-within:opacity-100 sm:right-full sm:bottom-auto sm:mr-3.5 sm:mb-0"
        >
          Ask my AI assistant
        </span>

        <button
          ref={buttonRef}
          type="button"
          onClick={onOpen}
          data-cursor="AI"
          aria-label="Ask my AI assistant"
          aria-haspopup="dialog"
          aria-expanded={false}
          aria-controls="assistant-panel"
          className="relative inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#A5F3FC]/45 bg-[var(--bg-elevated)]/90 text-[#A5F3FC] shadow-[0_10px_40px_-12px_rgba(165,243,252,0.55)] backdrop-blur-md transition-all duration-300 hover:border-[#A5F3FC] hover:shadow-[0_14px_50px_-10px_rgba(165,243,252,0.75)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)] active:scale-[0.97]"
        >
          {/* Breathing halo */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[#A5F3FC]/10 blur-md animate-[assistantBreathe_5.2s_ease-in-out_infinite]"
          />

          {/* Orbital ring with a single satellite */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[3px] rounded-full border border-[#A5F3FC]/25 animate-[assistantOrbit_16s_linear_infinite]"
          >
            <span className="absolute -top-[2px] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#A5F3FC] shadow-[0_0_8px_#A5F3FC]" />
          </span>

          {/* Core sparkle */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="relative h-6 w-6 drop-shadow-[0_0_8px_rgba(165,243,252,0.65)]"
            fill="none"
          >
            <path
              d="M12 3c.5 4.2 3.3 7 7.5 7.5-4.2.5-7 3.3-7.5 7.5-.5-4.2-3.3-7-7.5-7.5C8.7 10 11.5 7.2 12 3Z"
              fill="currentColor"
            />
            <circle cx="12" cy="12" r="1.15" fill="var(--bg-elevated)" />
          </svg>

          {hasThread && (
            <span
              aria-hidden="true"
              className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[#A5F3FC] shadow-[0_0_8px_#A5F3FC]"
            />
          )}
        </button>
      </div>
    </div>
  );
}
