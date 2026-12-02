import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, Send } from "lucide-react";
import { personalInfo } from "../../data/portfolioData";
import { revealProps } from "../../lib/motion";
import ContactBeacon from "../contact/ContactBeacon";
import TransmissionForm from "../contact/TransmissionForm";
import { GitHubIcon, LinkedInIcon } from "../ui/SocialIcons";

const CHANNELS = [
  {
    number: "01",
    label: "Email",
    value: personalInfo.links.email,
    href: `mailto:${personalInfo.links.email}`,
    Icon: Mail,
  },
  {
    number: "02",
    label: "Telegram",
    value: personalInfo.links.telegramHandle,
    href: personalInfo.links.telegram,
    Icon: Send,
    external: true,
  },
  {
    number: "03",
    label: "GitHub",
    value: "@hussnii",
    href: personalInfo.links.github,
    Icon: GitHubIcon,
    external: true,
  },
  {
    number: "04",
    label: "LinkedIn",
    value: "hussni-mohammed",
    href: personalInfo.links.linkedin,
    Icon: LinkedInIcon,
    external: true,
  },
  {
    number: "05",
    label: "Portfolio",
    value: "portfolio-brpw.vercel.app",
    href: personalInfo.links.existingPortfolio,
    Icon: ArrowUpRight,
    external: true,
  },
];

/**
 * Contact — the final scene.
 *
 * Same editorial grammar as the sections above (hairline rule, section number,
 * serif italic accent), but its own composition: an orbital beacon, an
 * oversized statement, a verified-channel ledger, and a single transmission
 * form. The form is honest about delivery: validation and states are real, the
 * mail route is real, and no message is ever claimed as sent until an endpoint
 * actually accepts it.
 */
export default function ContactSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="contact" className="relative isolate overflow-hidden">
      <ContactBeacon />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-16 pt-24 sm:px-10 md:pl-16 lg:pl-20 lg:pb-20 lg:pt-32">
        {/* Masthead */}
        <header className="border-t border-[var(--border)] pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--fg-subtle)]">
            <span className="inline-flex items-center gap-3">
              <span className="text-[var(--accent-ink)]">06</span>
              <span aria-hidden="true" className="h-px w-8 bg-[var(--border-strong)]" />
              <span className="text-[var(--fg-muted)]">Contact · final scene</span>
            </span>
            <span>06 / 06</span>
          </div>

          <motion.div
            {...revealProps(prefersReduced, 0, 28)}
            className="mt-8 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-16"
          >
            <h2 className="min-w-0 flex-1 text-balance text-[clamp(2.75rem,7.4vw,6.4rem)] font-medium leading-[0.88] tracking-[-0.04em] text-[var(--fg)]">
              Start a{" "}
              <span className="font-serif font-normal italic tracking-[-0.01em] text-[var(--accent-ink)]">
                conversation.
              </span>
            </h2>
            <p className="max-w-xs shrink-0 text-sm leading-[1.75] text-[var(--fg-muted)] lg:mb-2 lg:border-l lg:border-[var(--border)] lg:pl-6">
              Have a project, an opportunity, or an idea worth building? The
              details are what make a reply useful.
            </p>
          </motion.div>
        </header>

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          {/* Statement and verified channels */}
          <div className="lg:col-span-5">
            <motion.p
              {...revealProps(prefersReduced, 0.05, 20)}
              className="max-w-md font-serif text-[clamp(1.6rem,2.4vw,2.1rem)] leading-[1.34] text-[var(--fg)]"
            >
              I&apos;m in{" "}
              <span className="italic text-[var(--accent-ink)]">
                Bahir Dar, Ethiopia
              </span>
              , working across interfaces, APIs, and the data underneath them.
            </motion.p>

            <p className="mt-4 max-w-md text-sm leading-[1.85] text-[var(--fg-muted)]">
              {personalInfo.education.status} at{" "}
              {personalInfo.education.institution}. Every route below is one I
              actually read.
            </p>

            <div className="mt-10">
              <div className="flex items-baseline justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--fg-subtle)]">
                <span>Verified channels</span>
                <span>{String(CHANNELS.length).padStart(2, "0")}</span>
              </div>

              <ul className="mt-3 border-t border-[var(--border)]">
                {CHANNELS.map((channel) => (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      {...(channel.external
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                      className="group flex items-baseline gap-4 border-b border-[var(--border)] py-3.5 transition-colors duration-200 hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
                    >
                      <span className="w-6 shrink-0 font-mono text-[10px] tracking-[0.16em] text-[var(--fg-subtle)]">
                        {channel.number}
                      </span>
                      <span className="flex min-w-0 flex-1 items-baseline gap-3">
                        <channel.Icon
                          className="h-3.5 w-3.5 shrink-0 self-center text-[var(--fg-subtle)] transition-colors duration-200 group-hover:text-[var(--accent-ink)]"
                          aria-hidden="true"
                        />
                        <span className="shrink-0 text-sm text-[var(--fg)]">
                          {channel.label}
                        </span>
                        <span
                          title={channel.value}
                          className="min-w-0 truncate font-mono text-[11px] text-[var(--fg-subtle)]"
                        >
                          {channel.value}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 self-center text-[var(--fg-subtle)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-ink)]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* The transmission form */}
          <motion.div
            {...revealProps(prefersReduced, 0.1, 20)}
            className="lg:col-span-7"
          >
            <TransmissionForm />
          </motion.div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-[var(--border)] pt-5 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--fg-subtle)] sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#A5F3FC] shadow-[0_0_8px_#A5F3FC]"
            />
            End of transmission
          </span>
          <span>{personalInfo.location}</span>
        </div>
      </div>
    </section>
  );
}
