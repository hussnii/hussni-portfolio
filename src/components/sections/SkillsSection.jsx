import { motion, useReducedMotion } from "framer-motion";
import { skillCategories } from "../../data/portfolioData";
import SectionHeading from "../layout/SectionHeading";
import { itemRevealProps } from "../../lib/motion";

// Flattened once so the horizontal showcase reads as one continuous strip.
const marqueeItems = skillCategories.flatMap((category) => category.items);

export default function SkillsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative z-10 mx-auto max-w-7xl px-6 py-24 sm:px-10 md:pl-16 lg:pl-20 lg:py-36"
    >
      <SectionHeading
        number="04"
        eyebrow="Skills"
        title="Technical"
        italicAccent="capabilities."
        description="Core languages, frameworks, databases, and tools used across coursework and real-world software builds — listed, never rated."
      />

      {/* Continuous skills strip */}
      <div
        className="group relative -mx-6 mb-12 overflow-hidden border-y border-[var(--border)] py-4 sm:-mx-10 md:mx-0 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        aria-label="Skills showcase"
        role="group"
      >
        <div className="flex w-max animate-[skillMarquee_46s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 ? "true" : undefined}
              className="flex items-center"
            >
              {marqueeItems.map((item) => (
                <li
                  key={`${copy}-${item}`}
                  className="flex shrink-0 items-center gap-5 pr-5 font-serif text-2xl italic leading-none text-[var(--fg-muted)] transition-colors sm:gap-7 sm:pr-7 sm:text-3xl"
                >
                  <span className="whitespace-nowrap">{item}</span>
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 shrink-0 rounded-full bg-[#A5F3FC]"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Editorial index — categories as hairline rows, not cards */}
      <div className="border-t border-[var(--border)]">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.id}
            {...itemRevealProps(prefersReduced, index)}
            className="group border-b border-[var(--border)] transition-colors duration-500 hover:bg-[var(--surface)]"
          >
            <div className="grid gap-x-10 gap-y-3 px-1 py-7 md:grid-cols-12 md:items-baseline md:px-4">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--fg-subtle)] transition-colors duration-300 group-hover:text-[var(--accent-ink)] md:col-span-1">
                {category.number}
              </span>

              <h3 className="font-serif text-[clamp(1.85rem,3.1vw,2.7rem)] leading-none tracking-[-0.01em] text-[var(--fg-muted)] transition-all duration-500 group-hover:translate-x-1 group-hover:italic group-hover:text-[var(--fg)] md:col-span-4">
                {category.title}
              </h3>

              <ul className="flex flex-wrap items-baseline gap-x-3 gap-y-2 md:col-span-7">
                {category.items.map((skill, skillIndex) => (
                  <li
                    key={skill}
                    className="flex items-baseline gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)] transition-colors duration-300 group-hover:text-[var(--fg)]"
                  >
                    <span className="whitespace-nowrap">{skill}</span>
                    {skillIndex < category.items.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 shrink-0 self-center rounded-full bg-[var(--border-strong)]"
                      />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>

      <p className="mt-6 flex items-start gap-2.5 font-mono text-[10px] leading-relaxed text-[var(--fg-subtle)]">
        <span
          aria-hidden="true"
          className="mt-[5px] h-1 w-1 shrink-0 rounded-full bg-[#A5F3FC]"
        />
        Grouped by discipline, not ranked — no proficiency bars or invented scores.
      </p>
    </section>
  );
}
