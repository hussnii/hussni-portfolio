// Shared editorial motion language.
// One easing curve and one reveal distance across every section so the page
// reads as a single composed document rather than a set of templates.
export const EASE = [0.16, 1, 0.3, 1];

/**
 * Standard in-view reveal. Returns no motion props when the visitor has asked
 * for reduced motion, so content renders immediately and fully visible.
 */
export function revealProps(prefersReduced, delay = 0, distance = 22, amount = 0.2) {
  if (prefersReduced) return {};

  return {
    initial: { opacity: 0, y: distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount },
    transition: { duration: 0.7, delay, ease: EASE },
  };
}

/** Staggered reveal for rows inside an editorial index. */
export function itemRevealProps(prefersReduced, index, step = 0.06) {
  return revealProps(prefersReduced, Math.min(index * step, 0.32), 16, 0.15);
}
