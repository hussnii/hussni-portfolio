import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { personalInfo } from "../../data/portfolioData";

export default function Preloader({ onRevealStart, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("counting"); // counting -> beam -> curtains -> done

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setProgress(100);
      setPhase("done");
      onRevealStart?.();
      onComplete?.();
      return undefined;
    }

    let rafId = null;
    const duration = 1750;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth easeOutCubic progression from 0 to 100
      const eased = 1 - Math.pow(1 - ratio, 3);
      const nextValue = Math.round(eased * 100);
      setProgress(nextValue);

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setPhase("beam");
      }
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [onRevealStart, onComplete]);

  useEffect(() => {
    if (phase === "beam") {
      const timer = window.setTimeout(() => {
        onRevealStart?.();
        setPhase("curtains");
      }, 460);
      return () => window.clearTimeout(timer);
    }
    if (phase === "curtains") {
      const timer = window.setTimeout(() => {
        setPhase("done");
        onComplete?.();
      }, 760);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [phase, onRevealStart, onComplete]);

  const handleSkip = () => {
    setProgress(100);
    setPhase("done");
    onRevealStart?.();
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          className="fixed inset-0 z-[100] overflow-hidden select-none"
          role="dialog"
          aria-modal="true"
          aria-label="Loading portfolio"
        >
          {/* Top vertical curtain */}
          <motion.div
            initial={{ y: "0%" }}
            animate={phase === "curtains" ? { y: "-100%" } : { y: "0%" }}
            transition={{ duration: 0.72, ease: [0.77, 0, 0.175, 1] }}
            className="absolute inset-x-0 top-0 h-1/2 border-b border-white/10 bg-[#050505]"
          />

          {/* Bottom vertical curtain */}
          <motion.div
            initial={{ y: "0%" }}
            animate={phase === "curtains" ? { y: "100%" } : { y: "0%" }}
            transition={{ duration: 0.72, ease: [0.77, 0, 0.175, 1] }}
            className="absolute inset-x-0 bottom-0 h-1/2 border-t border-white/10 bg-[#050505]"
          />

          {/* Horizontal ice-blue laser slit beam */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={
              phase === "beam"
                ? { scaleX: 1, opacity: 1 }
                : phase === "curtains"
                  ? { scaleX: 1.05, opacity: 0 }
                  : { scaleX: 0, opacity: 0 }
            }
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 top-1/2 z-30 h-[2px] -translate-y-1/2 origin-center bg-[#A5F3FC]"
            style={{
              boxShadow:
                "0 0 18px 3px rgba(165, 243, 252, 0.85), 0 0 54px 10px rgba(165, 243, 252, 0.35)",
            }}
          />

          {/* Preloader metadata & 0-100% counter */}
          <motion.div
            animate={
              phase === "counting"
                ? { opacity: 1, filter: "blur(0px)" }
                : { opacity: 0, filter: "blur(6px)" }
            }
            transition={{ duration: 0.3 }}
            className="relative z-20 flex h-full flex-col justify-between px-6 py-7 text-white sm:px-10 sm:py-9"
          >
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-white/60">
              <span>{personalInfo.displayName} — PORTFOLIO</span>
              <span className="hidden sm:inline">BLACK UNIVERSE · ©{new Date().getFullYear()}</span>
            </div>

            <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#A5F3FC]">
                {personalInfo.eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                {personalInfo.displayName}
              </h2>
              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
                {personalInfo.subtitle}
              </p>

              <div className="mt-8 flex items-baseline gap-2">
                <span className="font-mono text-5xl font-light tabular-nums tracking-tight text-white sm:text-6xl">
                  {String(progress).padStart(3, "0")}
                </span>
                <span className="font-mono text-sm text-[#A5F3FC]">%</span>
              </div>

              <div className="mt-5 h-[1px] w-48 overflow-hidden bg-white/15 sm:w-64">
                <div
                  className="h-full bg-[#A5F3FC] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.28em] text-white/50">
                {progress < 100 ? "CALIBRATING STARFIELD" : "INITIATING SEQUENCE"}
              </p>
            </div>

            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
              <span>{personalInfo.location}</span>
              <button
                type="button"
                onClick={handleSkip}
                className="rounded-full border border-white/15 px-3 py-1 text-[10px] tracking-[0.2em] text-white/75 transition hover:border-[#A5F3FC] hover:text-[#A5F3FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                SKIP INTRO
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
