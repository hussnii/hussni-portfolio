import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import { navigationItems, personalInfo } from "../../data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "../ui/SocialIcons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-sm pb-16 md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:px-10 md:grid-cols-12 md:items-start md:pl-16 lg:pl-20">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] font-mono text-xs font-medium tracking-wider text-[var(--fg)]">
              {personalInfo.monogram}
            </span>
            <div>
              <p className="text-sm font-medium text-[var(--fg)]">{personalInfo.fullName}</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                {personalInfo.title}
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--fg-muted)]">
            {personalInfo.education.status} at {personalInfo.education.institution}.
          </p>
        </div>

        <nav className="md:col-span-4" aria-label="Footer navigation">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--fg-subtle)]">
            Sections
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4">
            {navigationItems.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.href}
                  className="font-mono text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--accent-ink)]"
                >
                  <span className="mr-1.5 text-[10px] text-[var(--fg-subtle)]">{item.number}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col items-start gap-4 md:col-span-3 md:items-end">
          <div className="flex items-center gap-2.5">
            <a
              href={personalInfo.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg-muted)] transition-colors hover:border-[#A5F3FC] hover:text-[var(--accent-ink)]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg-muted)] transition-colors hover:border-[#A5F3FC] hover:text-[var(--accent-ink)]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--fg-muted)] transition-colors hover:text-[var(--accent-ink)]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-6 py-5 font-mono text-[11px] text-[var(--fg-subtle)] sm:flex-row sm:px-10 md:pl-16 lg:pl-20">
          <span>© {new Date().getFullYear()} {personalInfo.fullName}.</span>
          <span>{personalInfo.location} · Built with React, Vite &amp; Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
