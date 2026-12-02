import { useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { projectsData } from "../data/portfolioData";
import ProjectVisualFrame from "../components/ui/ProjectVisualFrame";
import { getProjectScene } from "../components/projects/scene/sceneRegistry";
import { EASE, revealProps } from "../lib/motion";

const CHAPTERS = [
  { id: "context", label: "Context" },
  { id: "problem", label: "Problem" },
  { id: "approach", label: "Approach" },
  { id: "scope", label: "Confirmed scope" },
];

const isPending = (value) => !value || /pending verification/i.test(value);

function Chapter({ id, index, label, children }) {
  return (
    <section
      id={id}
      className="grid scroll-mt-28 gap-4 border-t border-[var(--border)] pt-9 md:grid-cols-12 md:gap-10"
    >
      <div className="flex items-baseline gap-3 md:col-span-3">
        <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--accent-ink)]">
          {index}
        </span>
        <h2 className="font-serif text-2xl leading-none text-[var(--fg)] md:text-[1.75rem]">
          {label}
        </h2>
      </div>
      <div className="max-w-2xl text-base leading-[1.85] text-[var(--fg-muted)] sm:text-lg md:col-span-9">
        {children}
      </div>
    </section>
  );
}

function PendingNote({ children }) {
  return (
    <p className="border-l border-dashed border-[var(--border-strong)] pl-4 font-mono text-xs leading-[1.8] text-[var(--fg-muted)]">
      {children}
    </p>
  );
}

export default function ProjectDetailPage() {
  const { id } = useParams();
  const prefersReduced = useReducedMotion();
  const visualRef = useRef(null);

  const currentIndex = projectsData.findIndex((item) => item.id === id);
  const project = currentIndex >= 0 ? projectsData[currentIndex] : null;

  const { scrollYProgress } = useScroll();
  const { scrollYProgress: visualProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"],
  });
  const visualY = useTransform(
    visualProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [36, -36],
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [id]);

  if (!project) {
    return (
      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-10 mx-auto min-h-[75vh] max-w-5xl px-6 pt-32 pb-20 sm:px-10 md:pl-16 lg:pl-20"
      >
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--fg-muted)] transition hover:text-[var(--accent-ink)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to projects
        </Link>
        <h1 className="mt-12 font-serif text-[clamp(2.6rem,6vw,4.5rem)] italic leading-[0.9] text-[var(--fg)]">
          Case study not found.
        </h1>
        <p className="mt-4 max-w-md text-[var(--fg-muted)]">
          This route does not match a verified project entry. Return to the index
          to browse the documented work.
        </p>
      </main>
    );
  }

  const prevProject =
    projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];
  const scene = getProjectScene(project.id);

  return (
    <motion.main
      id="main-content"
      tabIndex={-1}
      initial={prefersReduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="relative z-10"
    >
      {/* Scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-40 h-px origin-left bg-[#A5F3FC]"
      />

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-28 sm:px-10 sm:pt-32 md:pl-16 lg:pl-20">
        <Link
          to="/#projects"
          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--fg-muted)] transition hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          All Projects
        </Link>

        <header className="mt-10 border-t border-[var(--border)] pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--fg-subtle)]">
            <span className="inline-flex items-center gap-3">
              <span className="text-[var(--accent-ink)]">{project.number}</span>
              <span aria-hidden="true" className="h-px w-8 bg-[var(--border-strong)]" />
              <span className="text-[var(--fg-muted)]">Case study</span>
            </span>
            <span className="max-w-[60%] text-right leading-relaxed">
              {project.category}
            </span>
          </div>

          <motion.div
            {...revealProps(prefersReduced, 0, 26)}
            className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-14"
          >
            <h1 className="min-w-0 max-w-4xl font-serif text-[clamp(2.9rem,7.6vw,6.25rem)] italic leading-[0.88] tracking-[-0.02em] text-[var(--fg)]">
              {project.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:justify-end lg:pb-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--pill-bg)] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--pill-fg)] transition hover:bg-[#A5F3FC] hover:text-[#050505] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  Live Site
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--fg)] transition hover:border-[#A5F3FC] hover:text-[var(--accent-ink)]"
                >
                  Source
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {!project.liveUrl && !project.githubUrl && (
                <span className="border border-dashed border-[var(--border-strong)] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
                  Public links pending verification
                </span>
              )}
            </div>
          </motion.div>

          <p className="mt-8 max-w-2xl font-serif text-[clamp(1.35rem,2.1vw,1.85rem)] leading-[1.4] text-[var(--fg)]">
            {project.summary}
          </p>

          <dl className="mt-8 grid gap-6 border-y border-[var(--border)] py-5 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--fg-subtle)]">
                Status
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-[var(--fg)]">
                {project.status}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--fg-subtle)]">
                Category
              </dt>
              <dd className="mt-1.5 text-sm text-[var(--fg-muted)]">
                {project.category}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--fg-subtle)]">
                Verified stack
              </dt>
              <dd className="mt-1.5 text-sm text-[var(--fg-muted)]">
                {project.stack.length > 0
                  ? project.stack.join(" · ")
                  : "Pending confirmation"}
              </dd>
            </div>
          </dl>

          <nav
            aria-label="Sections in this case study"
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-subtle)]"
          >
            <span className="text-[var(--fg-muted)]">In this study</span>
            {CHAPTERS.map((chapter) => (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                className="group inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-ink)]"
              >
                <span
                  aria-hidden="true"
                  className="h-px w-3 bg-[var(--border-strong)] transition-colors group-hover:bg-[#A5F3FC]"
                />
                {chapter.label}
              </a>
            ))}
          </nav>
        </header>

        <section ref={visualRef} className="mt-12" aria-label="Project visual">
          <motion.div style={{ y: visualY }}>
            <ProjectVisualFrame project={project} size="hero" />
          </motion.div>

          {/* Every plate is a concept composition, and it says so here too. */}
          <div className="mt-3 flex flex-wrap items-start justify-between gap-x-8 gap-y-2 font-mono text-[10px] leading-[1.7] text-[var(--fg-subtle)]">
            <span className="uppercase tracking-[0.2em]">
              Visual · {scene ? scene.name : "Illustrative"}
            </span>
            <span className="max-w-xl">
              {scene ? scene.note : project.screenshotNote}
            </span>
          </div>
        </section>

        <div className="mt-16 space-y-12">
          <Chapter id="context" index="01" label="Context">
            <p>{project.overview}</p>
          </Chapter>

          <Chapter id="problem" index="02" label="Problem">
            {isPending(project.problem) ? (
              <PendingNote>{project.problem}</PendingNote>
            ) : (
              <p>{project.problem}</p>
            )}
          </Chapter>

          <Chapter id="approach" index="03" label="Approach">
            {isPending(project.solution) ? (
              <PendingNote>{project.solution}</PendingNote>
            ) : (
              <p>{project.solution}</p>
            )}
          </Chapter>

          <Chapter id="scope" index="04" label="Confirmed scope">
            <ul>
              {project.features.map((feature, featureIndex) => (
                <li
                  key={feature}
                  className="flex items-start gap-4 border-b border-[var(--border)] py-3.5 first:pt-0 last:border-0"
                >
                  <span className="mt-1 font-mono text-[10px] tracking-[0.16em] text-[var(--accent-ink)]">
                    {String(featureIndex + 1).padStart(2, "0")}
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </Chapter>
        </div>

        <nav aria-label="More case studies" className="mt-20 border-t border-[var(--border)]">
          <Link
            to={`/projects/${prevProject.id}`}
            className="group flex items-center justify-between gap-6 border-b border-[var(--border)] py-8"
          >
            <span className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--fg-subtle)]">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
                Previous · {prevProject.number}
              </span>
              <span className="mt-2 block truncate font-serif text-[clamp(1.9rem,4.6vw,3.4rem)] leading-tight text-[var(--fg-muted)] transition-colors duration-300 group-hover:text-[var(--fg)] group-hover:italic">
                {prevProject.title}
              </span>
            </span>
          </Link>

          <Link
            to={`/projects/${nextProject.id}`}
            className="group flex items-center justify-between gap-6 border-b border-[var(--border)] py-8 text-right"
          >
            <span className="min-w-0 flex-1 text-right">
              <span className="inline-flex items-center justify-end gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--fg-subtle)]">
                Next · {nextProject.number}
              </span>
              <span className="mt-2 block truncate font-serif text-[clamp(1.9rem,4.6vw,3.4rem)] leading-tight text-[var(--fg-muted)] transition-colors duration-300 group-hover:text-[var(--fg)] group-hover:italic">
                {nextProject.title}
              </span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 text-[var(--fg-subtle)] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[var(--accent-ink)]" />
          </Link>
        </nav>
      </div>
    </motion.main>
  );
}
