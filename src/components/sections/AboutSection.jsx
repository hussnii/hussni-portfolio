import { motion, useReducedMotion } from "framer-motion";
import {
  journeyMilestones,
  personalInfo,
  processSteps,
} from "../../data/portfolioData";
import SectionHeading from "../layout/SectionHeading";
import { itemRevealProps, revealProps } from "../../lib/motion";

function FactRow({ label, children }) {
  return (
    <div className="grid gap-1.5 py-5 sm:grid-cols-[104px_1fr] sm:gap-6">
      <dt className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--fg-subtle)]">
        {label}
      </dt>
      <dd className="min-w-0 text-sm leading-relaxed text-[var(--fg-muted)]">
        {children}
      </dd>
    </div>
  );
}

export default function AboutSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-7xl px-6 py-24 sm:px-10 md:pl-16 lg:pl-20 lg:py-36"
    >
      <SectionHeading
        number="02"
        eyebrow="About"
        title="Thoughtful systems,"
        italicAccent="purposeful craft."
        description="A closer look at my academic foundation, engineering mindset, and how I move from idea to reliable software."
      />

      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Editorial lead + approach */}
        <div className="lg:col-span-7">
          <motion.p
            {...revealProps(prefersReduced)}
            className="font-serif text-[clamp(1.55rem,2.6vw,2.3rem)] leading-[1.25] tracking-[-0.01em] text-[var(--fg)]"
          >
            {personalInfo.intro}
          </motion.p>

          <motion.div
            {...revealProps(prefersReduced, 0.1)}
            className="mt-9 max-w-xl border-t border-[var(--border)] pt-8"
          >
            <p className="text-base leading-[1.9] text-[var(--fg-muted)] sm:text-[1.0625rem]">
              {personalInfo.approach}
            </p>
          </motion.div>
        </div>

        {/* Fact rail — hairline definitions instead of cards */}
        <motion.aside
          {...revealProps(prefersReduced, 0.16)}
          className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--fg-subtle)]">
            At a glance
          </p>
          <dl className="mt-3 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            <FactRow label="Education">
              <span className="block text-[var(--fg)]">
                {personalInfo.education.degree}
              </span>
              <span className="mt-0.5 block">
                {personalInfo.education.institution}
              </span>
              <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-subtle)]">
                {personalInfo.education.status}
              </span>
            </FactRow>

            <FactRow label="Focus">
              <ul className="space-y-2">
                {personalInfo.interests.map((interest) => (
                  <li key={interest} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-[10px] h-px w-3 shrink-0 bg-[var(--border-strong)]"
                    />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </FactRow>

            <FactRow label="Based in">{personalInfo.location}</FactRow>

            <FactRow label="Currently">
              {personalInfo.title}
              <span aria-hidden="true" className="mx-2 text-[var(--fg-subtle)]">
                ·
              </span>
              {personalInfo.education.status}
            </FactRow>
          </dl>
        </motion.aside>
      </div>

      {/* Academic & engineering trajectory — numbered editorial rows */}
      <div className="mt-24 sm:mt-28">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)] pb-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--fg-subtle)]">
            Academic &amp; engineering trajectory
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-subtle)]">
            BDU · SWE
          </span>
        </div>

        <ol>
          {journeyMilestones.map((item, index) => (
            <motion.li
              key={item.phase}
              {...itemRevealProps(prefersReduced, index)}
              className="group grid gap-2.5 border-b border-[var(--border)] py-7 transition-colors duration-500 hover:border-[var(--border-strong)] md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent-ink)] md:col-span-2">
                {item.phase}
              </span>
              <h3 className="font-serif text-2xl leading-[1.1] text-[var(--fg)] transition-transform duration-500 group-hover:translate-x-1 sm:text-3xl md:col-span-4">
                {item.title}
              </h3>
              <p className="max-w-xl text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base md:col-span-6">
                {item.detail}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>

      {/* Development approach — rule-topped strip */}
      <div className="mt-20">
        <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--fg-subtle)]">
          Development approach
        </p>
        <ol className="mt-6 grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-6">
          {processSteps.map((item, index) => (
            <motion.li
              key={item.step}
              {...itemRevealProps(prefersReduced, index, 0.05)}
              className="group border-t border-[var(--border)] pt-4 transition-colors duration-500 hover:border-[#A5F3FC]"
            >
              <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--accent-ink)]">
                {item.step}
              </span>
              <h3 className="mt-2 text-base font-medium text-[var(--fg)]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                {item.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
