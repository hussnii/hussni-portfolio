import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { personalInfo } from "../../data/portfolioData";
import TopographicOrbCanvas from "../space/TopographicOrbCanvas";

const CLIP_EASE = [0.16, 1, 0.3, 1];

export default function HeroSection({ revealActive = true }) {
  const containerRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    scrollProgressRef.current = prefersReduced ? 0 : latest;
  });

  useEffect(() => {
    if (prefersReduced) {
      scrollProgressRef.current = 0;
    }
  }, [prefersReduced]);

  // Scroll-driven spread, scale, blur, and fade-out choreography
  const metaOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const metaY = useTransform(scrollYProgress, [0, 0.35], [0, -24]);

  const eyebrowY = useTransform(scrollYProgress, [0, 0.5], [0, -44]);
  const eyebrowOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  const titleScale = useTransform(scrollYProgress, [0, 0.65], [1, 1.06]);
  const titleOpacity = useTransform(scrollYProgress, [0.12, 0.65], [1, 0]);
  const titleBlur = useTransform(
    scrollYProgress,
    [0.12, 0.65],
    ["blur(0px)", "blur(10px)"],
  );
  const firstWordX = useTransform(scrollYProgress, [0, 0.65], [0, -46]);
  const secondWordX = useTransform(scrollYProgress, [0, 0.65], [0, 26]);

  // The portrait plate drifts on a later, slower curve than the name so the
  // three hero elements separate by depth instead of fading as one block.
  const portraitY = useTransform(scrollYProgress, [0, 0.62], [0, -38]);
  const portraitOpacity = useTransform(scrollYProgress, [0.14, 0.58], [1, 0]);

  const bottomY = useTransform(scrollYProgress, [0, 0.55], [0, 42]);
  const bottomOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const bottomBlur = useTransform(
    scrollYProgress,
    [0.05, 0.5],
    ["blur(0px)", "blur(6px)"],
  );

  const handleScrollTo = (event, targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      event.preventDefault();
      el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  const animateState = revealActive ? "visible" : "hidden";

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[200vh] w-full"
      aria-label="Introduction"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden px-6 pt-24 pb-16 sm:px-10 sm:pt-28 md:pb-10 md:pl-16 lg:pl-20">
        {/* Interactive 3D procedural topographic contour sphere */}
        <TopographicOrbCanvas scrollProgressRef={scrollProgressRef} />

        {/* Step 1: Top metadata bar */}
        <motion.div
          style={prefersReduced ? undefined : { opacity: metaOpacity, y: metaY }}
          initial={{ opacity: 0, y: -10 }}
          animate={
            revealActive
              ? { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.42, ease: CLIP_EASE } }
              : { opacity: 0, y: -10 }
          }
          className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-b border-[var(--border)] pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--fg-muted)] sm:text-[11px]"
        >
          <span className="truncate">
            {personalInfo.displayName}
            <span className="hidden sm:inline"> · PORTFOLIO</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A5F3FC] ice-glow" />
            <span>{personalInfo.location}</span>
          </span>
        </motion.div>

        {/* Step 2: Editorial stage — oversized name at left, orb at centre, portrait at right */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center">
          <div className="grid w-full items-center gap-10 lg:grid-cols-12">
            <div className="w-full text-center lg:col-span-8 lg:text-left">
              {/* Eyebrow clip mask */}
              <motion.div
                style={prefersReduced ? undefined : { y: eyebrowY, opacity: eyebrowOpacity }}
                className="overflow-hidden pb-1"
              >
                <motion.p
                  initial="hidden"
                  animate={animateState}
                  variants={{
                    hidden: { y: prefersReduced ? "0%" : "115%", opacity: prefersReduced ? 1 : 0 },
                    visible: {
                      y: "0%",
                      opacity: 1,
                      transition: { duration: 0.72, delay: 0.08, ease: CLIP_EASE },
                    },
                  }}
                  className="font-mono text-[10px] uppercase tracking-[0.34em] text-[var(--accent-ink)] sm:text-xs"
                >
                  {personalInfo.eyebrow}
                </motion.p>
              </motion.div>

              {/* Name — two lines, hung on the left edge of the page grid */}
              <motion.div
                style={
                  prefersReduced
                    ? undefined
                    : { scale: titleScale, opacity: titleOpacity, filter: titleBlur }
                }
                className="mt-3 origin-left sm:mt-5"
              >
                <h1
                  aria-label="Hussnia Mohammed"
                  className="flex flex-col items-center gap-0.5 tracking-[-0.035em] text-[var(--fg)] lg:items-start lg:gap-0"
                >
                  <span className="overflow-hidden py-0.5">
                    <motion.span
                      style={prefersReduced ? undefined : { x: firstWordX }}
                      initial="hidden"
                      animate={animateState}
                      variants={{
                        hidden: { y: prefersReduced ? "0%" : "115%" },
                        visible: {
                          y: "0%",
                          transition: { duration: 0.85, delay: 0.16, ease: CLIP_EASE },
                        },
                      }}
                      className="block text-[clamp(2.6rem,10.2vw,9.35rem)] font-medium leading-[0.9]"
                    >
                      HUSSNIA
                    </motion.span>
                  </span>

                  <span className="overflow-hidden py-0.5">
                    <motion.span
                      style={prefersReduced ? undefined : { x: secondWordX }}
                      initial="hidden"
                      animate={animateState}
                      variants={{
                        hidden: { y: prefersReduced ? "0%" : "115%" },
                        visible: {
                          y: "0%",
                          transition: { duration: 0.85, delay: 0.28, ease: CLIP_EASE },
                        },
                      }}
                      className="block font-serif text-[clamp(2.75rem,10.6vw,9.7rem)] italic font-normal leading-[0.9] text-[var(--accent-ink)]"
                    >
                      MOHAMMED
                    </motion.span>
                  </span>
                </h1>
              </motion.div>

              {/* Subtitle clip mask */}
              <motion.div
                style={prefersReduced ? undefined : { opacity: titleOpacity, filter: titleBlur }}
                className="mt-4 overflow-hidden py-1 sm:mt-5"
              >
                <motion.p
                  initial="hidden"
                  animate={animateState}
                  variants={{
                    hidden: { y: prefersReduced ? "0%" : "115%", opacity: prefersReduced ? 1 : 0 },
                    visible: {
                      y: "0%",
                      opacity: 1,
                      transition: { duration: 0.72, delay: 0.38, ease: CLIP_EASE },
                    },
                  }}
                  className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--fg-muted)] sm:text-xs sm:tracking-[0.28em]"
                >
                  {personalInfo.subtitle}
                </motion.p>
              </motion.div>
            </div>

            {/* Portrait plate — mirrors the reference's framed portrait column.
                Renders the real photograph as soon as personalInfo.portrait is set. */}
            <motion.figure
              style={
                prefersReduced
                  ? undefined
                  : { y: portraitY, opacity: portraitOpacity }
              }
              initial={{ opacity: 0, y: prefersReduced ? 0 : 22 }}
              animate={
                revealActive
                  ? { opacity: 1, y: 0, transition: { duration: 0.85, delay: 0.48, ease: CLIP_EASE } }
                  : { opacity: 0, y: prefersReduced ? 0 : 22 }
              }
              className="hidden w-[clamp(196px,17vw,252px)] shrink-0 justify-self-end lg:col-span-4 lg:block"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-elevated)]">
                {personalInfo.portrait ? (
                  <img
                    src={personalInfo.portrait}
                    alt={`Portrait of ${personalInfo.fullName}`}
                    className="h-full w-full object-cover"
                    loading="eager"
                    decoding="async"
                  />
                ) : (
                  <div className="absolute inset-0">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-50"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(to bottom, var(--border) 0 1px, transparent 1px 22px), repeating-linear-gradient(to right, var(--border) 0 1px, transparent 1px 22px)",
                      }}
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
                      <div aria-hidden="true" className="relative h-14 w-14">
                        <span className="absolute inset-0 rounded-full border border-[var(--border-strong)]" />
                        <span className="absolute top-1/2 left-1/2 h-px w-20 -translate-x-1/2 -translate-y-1/2 bg-[var(--border-strong)]" />
                        <span className="absolute top-1/2 left-1/2 h-20 w-px -translate-x-1/2 -translate-y-1/2 bg-[var(--border-strong)]" />
                      </div>
                      <div className="flex flex-col items-center gap-1.5">
                        <span className="font-mono text-[9px] uppercase tracking-[0.32em] text-[var(--fg-subtle)]">
                          Portrait
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-[0.32em] text-[var(--accent-ink)]">
                          Awaiting capture
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--bg-glass)] px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-[var(--accent-ink)] uppercase backdrop-blur-sm">
                  <span className="truncate">{personalInfo.displayName}</span>
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#A5F3FC]" aria-hidden="true" />
                </figcaption>
              </div>
            </motion.figure>
          </div>
        </div>

        {/* Step 3: Intro line, entry actions and scroll cue */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { y: bottomY, opacity: bottomOpacity, filter: bottomBlur }
          }
          initial={{ opacity: 0, y: 18 }}
          animate={
            revealActive
              ? { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.6, ease: CLIP_EASE } }
              : { opacity: 0, y: 18 }
          }
          className="relative z-10 mx-auto w-full max-w-7xl border-t border-[var(--border)] pt-5 sm:pt-6"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
                {personalInfo.heroIntro.lead}{" "}
                <span className="font-serif text-[1.15em] italic text-[var(--accent-ink)]">
                  {personalInfo.heroIntro.accent}
                </span>
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  onClick={(event) => handleScrollTo(event, "projects")}
                  data-cursor="Explore"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--pill-bg)] px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--pill-fg)] transition hover:bg-[#A5F3FC] hover:text-[#050505] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:px-6 sm:py-3 sm:text-[11px]"
                >
                  EXPLORE MY WORK
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>

                <a
                  href="#contact"
                  onClick={(event) => handleScrollTo(event, "contact")}
                  data-cursor="Connect"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--fg)] backdrop-blur-sm transition hover:border-[#A5F3FC] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:px-6 sm:py-3 sm:text-[11px]"
                >
                  LET&apos;S CONNECT
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <a
              href="#about"
              onClick={(event) => handleScrollTo(event, "about")}
              className="group inline-flex shrink-0 items-center gap-3 self-start font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--fg-muted)] transition-colors hover:text-[var(--accent-ink)] lg:self-auto"
            >
              <span>Scroll to explore</span>
              <span className="relative h-6 w-px overflow-hidden bg-[var(--border-strong)]">
                <span className="absolute inset-x-0 top-0 h-3 bg-[#A5F3FC] animate-pulse" />
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
