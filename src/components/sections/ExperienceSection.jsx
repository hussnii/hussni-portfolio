import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, Terminal } from "lucide-react";
import { experienceData, personalInfo } from "../../data/portfolioData";
import SectionHeading from "../layout/SectionHeading";
import { itemRevealProps, revealProps } from "../../lib/motion";

function PendingNote({ children }) {
  return (
    <span className="inline-block border-b border-dashed border-[var(--border-strong)] pb-1 font-mono text-[11px] leading-relaxed text-[var(--fg-subtle)]">
      {children}
    </span>
  );
}

function VerifiedList({ items, pendingLabel }) {
  if (items.length === 0) return <PendingNote>{pendingLabel}</PendingNote>;

  return (
    <ul className="space-y-2.5">
      {items.map((entry, index) => (
        <li
          key={`${entry}-${index}`}
          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg-muted)]"
        >
          <span
            aria-hidden="true"
            className="mt-[9px] h-px w-3 shrink-0 bg-[var(--border-strong)]"
          />
          <span>{entry}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ExperienceSection() {
  const prefersReduced = useReducedMotion();

  const terminalUser = personalInfo.fullName.split(" ")[0].toLowerCase();

  const terminalEntries = [
    ...experienceData.map((item) => ({
      id: item.id,
      line: `${item.company} — ${item.role}`,
      note: item.isPlaceholderMeta
        ? "role confirmed · dates & scope pending"
        : `${item.period} · ${item.location}`,
    })),
    {
      id: "education",
      line: `${personalInfo.education.institution} — ${personalInfo.education.degree}`,
      note: personalInfo.education.status,
    },
  ];

  return (
    <section
      id="experience"
      className="relative z-10 mx-auto max-w-7xl px-6 py-24 sm:px-10 md:pl-16 lg:pl-20 lg:py-36"
    >
      <SectionHeading
        number="03"
        eyebrow="Experience"
        title="Career"
        italicAccent="pipeline."
        description="Employer and role are confirmed. Timeline, scope, and impact stay explicitly marked as pending until verified — never estimated."
      />

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Sticky record rail */}
        <motion.aside
          {...revealProps(prefersReduced)}
          className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--fg-subtle)]">
            Current record
          </p>

          <div className="mt-3 overflow-hidden border border-[var(--border)] bg-[var(--bg-elevated)]/80 backdrop-blur-md">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-3.5 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#A5F3FC]/70" />
              </div>
              <span className="truncate font-mono text-[10px] tracking-[0.12em] text-[var(--fg-muted)]">
                {terminalUser}@universe — experience
              </span>
              <Terminal
                className="h-3.5 w-3.5 shrink-0 text-[var(--fg-subtle)]"
                aria-hidden="true"
              />
            </div>

            <div className="space-y-3 p-4 font-mono text-[11px] leading-relaxed">
              <p className="text-[var(--fg-muted)]">
                <span className="text-[var(--accent-ink)]">$</span> git log
                --graph --oneline
              </p>
              <div className="space-y-3 border-l border-[var(--border)] pl-3">
                {terminalEntries.map((entry) => (
                  <div key={entry.id} className="space-y-0.5">
                    <p className="break-words text-[var(--fg)]">
                      <span className="text-[var(--accent-ink)]">*</span>{" "}
                      {entry.line}
                    </p>
                    <p className="break-words text-[var(--fg-subtle)]">
                      │ {entry.note}
                    </p>
                  </div>
                ))}
              </div>
              <p className="pt-1 text-[10px] leading-relaxed text-[var(--fg-subtle)]">
                <span
                  aria-hidden="true"
                  className="mr-1.5 inline-block h-3 w-1.5 animate-pulse bg-[#A5F3FC] align-middle"
                />
                unverified details stay unpublished
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-3 border-t border-[var(--border)] pt-5">
            <GraduationCap
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ink)]"
              aria-hidden="true"
            />
            <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
              <span className="block text-[var(--fg)]">
                {personalInfo.education.degree}
              </span>
              {personalInfo.education.institution}
              <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-subtle)]">
                {personalInfo.education.status}
              </span>
            </p>
          </div>
        </motion.aside>

        {/* Editorial entries */}
        <div className="lg:col-span-8">
          {experienceData.map((item, index) => (
            <motion.article
              key={item.id}
              {...itemRevealProps(prefersReduced, index)}
              className={`border-t border-[var(--border)] pt-8 ${
                index === 0 ? "" : "mt-14"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-x-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--fg-subtle)]">
                    <span className="text-[var(--accent-ink)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true" className="h-px w-4 bg-[var(--border-strong)]" />
                    <span>{item.role}</span>
                  </p>
                  <h3 className="mt-2.5 font-serif text-[clamp(2.2rem,4.4vw,3.4rem)] leading-none tracking-[-0.01em] text-[var(--fg)]">
                    {item.company}
                  </h3>
                </div>

                <div className="flex flex-col items-start gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-subtle)] sm:items-end">
                  <span
                    className={`border px-2.5 py-1 ${
                      item.pendingFields?.includes("period")
                        ? "border-dashed border-[var(--border-strong)] text-[var(--fg-muted)]"
                        : "border-[var(--border)]"
                    }`}
                  >
                    {item.period}
                  </span>
                  <span className="max-w-[230px] leading-relaxed sm:text-right">
                    {item.location}
                  </span>
                </div>
              </div>

              <p className="mt-6 max-w-2xl text-base leading-[1.8] text-[var(--fg-muted)]">
                {item.summary}
              </p>

              <dl className="mt-8 grid gap-8 sm:grid-cols-2 sm:gap-10">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--fg-subtle)]">
                    Responsibilities
                  </dt>
                  <dd className="mt-3">
                    <VerifiedList
                      items={item.responsibilities}
                      pendingLabel="Awaiting verified responsibilities."
                    />
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--fg-subtle)]">
                    Key achievements
                  </dt>
                  <dd className="mt-3">
                    <VerifiedList
                      items={item.achievements}
                      pendingLabel="Awaiting verified achievements."
                    />
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[var(--border)] pt-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--fg-subtle)]">
                  Stack
                </span>
                {item.stack.length > 0 ? (
                  <span className="font-mono text-[11px] tracking-[0.02em] text-[var(--fg-muted)]">
                    {item.stack.join(" · ")}
                  </span>
                ) : (
                  <PendingNote>Production stack pending confirmation.</PendingNote>
                )}
              </div>

              {item.isPlaceholderMeta && (
                <p className="mt-3 font-mono text-[10px] leading-relaxed text-[var(--fg-subtle)]">
                  Dashed details are intentionally withheld until they can be verified.
                </p>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
