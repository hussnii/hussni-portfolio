import { motion, useReducedMotion } from "framer-motion";
import { navigationItems } from "../../data/portfolioData";
import { revealProps } from "../../lib/motion";

/**
 * Editorial masthead shared by every section.
 * The hairline top rule plus the oversized title act as the transition between
 * sections, so no separate divider component is needed.
 */
export default function SectionHeading({
  number,
  eyebrow,
  title,
  italicAccent,
  description,
  meta,
}) {
  const prefersReduced = useReducedMotion();
  const total = String(navigationItems.length).padStart(2, "0");
  const counter = meta || (number ? `${number} / ${total}` : total);

  return (
    <header className="mb-14 border-t border-[var(--border)] pt-5 sm:mb-20">
      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--fg-subtle)]">
        <span className="inline-flex items-center gap-3">
          {number && <span className="text-[var(--accent-ink)]">{number}</span>}
          {number && (
            <span aria-hidden="true" className="h-px w-8 bg-[var(--border-strong)]" />
          )}
          <span className="text-[var(--fg-muted)]">{eyebrow}</span>
        </span>
        <span>{counter}</span>
      </div>

      <motion.div
        {...revealProps(prefersReduced, 0, 28)}
        className="mt-8 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-16"
      >
        <h2 className="min-w-0 flex-1 text-balance text-[clamp(2.6rem,6.8vw,5.9rem)] font-medium leading-[0.9] tracking-[-0.035em] text-[var(--fg)]">
          {title}{" "}
          {italicAccent && (
            <span className="font-serif font-normal italic tracking-[-0.01em] text-[var(--accent-ink)]">
              {italicAccent}
            </span>
          )}
        </h2>

        {description && (
          <p className="max-w-xs shrink-0 text-sm leading-[1.75] text-[var(--fg-muted)] lg:mb-2 lg:border-l lg:border-[var(--border)] lg:pl-6">
            {description}
          </p>
        )}
      </motion.div>
    </header>
  );
}
