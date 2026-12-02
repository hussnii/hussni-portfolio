import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { projectsData } from "../../data/portfolioData";
import ProjectVisualFrame from "../ui/ProjectVisualFrame";
import { EASE, revealProps } from "../../lib/motion";

const PREVIEW_WIDTH = 300;
const PREVIEW_HEIGHT = 250;

function StatusDot({ tone }) {
  const dotClass =
    tone === "live"
      ? "bg-[#A5F3FC] shadow-[0_0_8px_#A5F3FC]"
      : tone === "wip"
        ? "bg-amber-400"
        : tone === "accent"
          ? "bg-[var(--fg)]"
          : "bg-[var(--fg-subtle)]";

  return (
    <span
      aria-hidden="true"
      className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotClass}`}
    />
  );
}

function MetaRow({ label, children }) {
  return (
    <div className="grid grid-cols-[78px_1fr] gap-4 py-3 sm:grid-cols-[96px_1fr]">
      <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--fg-subtle)]">
        {label}
      </dt>
      <dd className="min-w-0 text-sm text-[var(--fg)]">{children}</dd>
    </div>
  );
}

export default function ProjectsSection() {
  const [openId, setOpenId] = useState(projectsData[0].id);
  const [hoveredId, setHoveredId] = useState(null);
  const [previewEnabled, setPreviewEnabled] = useState(false);
  const prefersReduced = useReducedMotion();

  const previewRef = useRef(null);

  // The floating preview is a pointer-device affordance only. Touch and
  // narrow screens keep the expanding panels as the single source of detail.
  useEffect(() => {
    const query = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 1024px)",
    );
    const update = () => setPreviewEnabled(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const openIndex = openId
    ? projectsData.findIndex((project) => project.id === openId)
    : -1;
  const openProject = openIndex >= 0 ? projectsData[openIndex] : null;
  const total = String(projectsData.length).padStart(2, "0");

  const hoveredProject = hoveredId
    ? projectsData.find((project) => project.id === hoveredId)
    : null;
  const showPreview = previewEnabled && !prefersReduced && Boolean(hoveredProject);

  const toggleProject = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  // Direct transform on the wrapper: the plate follows the pointer without a
  // React re-render, and stays clear of the viewport edges.
  const positionPreview = (event) => {
    if (!previewEnabled) return;
    const element = previewRef.current;
    if (!element) return;
    const maxX = window.innerWidth - PREVIEW_WIDTH - 24;
    const maxY = window.innerHeight - PREVIEW_HEIGHT - 24;
    const x = Math.max(24, Math.min(event.clientX + 36, maxX));
    // Keep the plate below the fixed navbar so it is never half-hidden.
    const y = Math.max(74, Math.min(event.clientY - PREVIEW_HEIGHT / 2, maxY));
    element.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
  };

  const handleRowPointerEnter = (event, id) => {
    positionPreview(event);
    setHoveredId(id);
  };

  return (
    <section
      id="projects"
      className="relative z-10 mx-auto max-w-7xl px-6 py-24 sm:px-10 md:pl-16 lg:pl-20 lg:py-36"
    >
      {/* Editorial masthead with live index counter */}
      <header className="mb-12 border-t border-[var(--border)] pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--fg-subtle)]">
          <span className="inline-flex items-center gap-3">
            <span className="text-[var(--accent-ink)]">05</span>
            <span aria-hidden="true" className="h-px w-8 bg-[var(--border-strong)]" />
            <span className="text-[var(--fg-muted)]">Selected work</span>
          </span>
          <span aria-live="polite" aria-atomic="true" className="text-[var(--fg-muted)]">
            {openProject ? String(openIndex + 1).padStart(2, "0") : "00"} / {total}{" "}
            open
          </span>
        </div>

        <div className="mt-8 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <h2 className="min-w-0 flex-1 text-balance text-[clamp(2.6rem,6.8vw,5.9rem)] font-medium leading-[0.9] tracking-[-0.035em] text-[var(--fg)]">
            Shipped{" "}
            <span className="font-serif font-normal italic tracking-[-0.01em] text-[var(--accent-ink)]">
              &amp; active.
            </span>
          </h2>
          <p className="max-w-xs shrink-0 text-sm leading-[1.75] text-[var(--fg-muted)] lg:mb-2 lg:border-l lg:border-[var(--border)] lg:pl-6">
            Expand a row to inspect its verified stack, status and dedicated case
            study. Nothing here is estimated.
          </p>
        </div>
      </header>

      {/* Editorial index */}
      <div
        className="border-t border-[var(--border)]"
        onPointerLeave={() => setHoveredId(null)}
      >
        {projectsData.map((project) => {
          const isOpen = openId === project.id;
          const isDimmed = Boolean(
            previewEnabled && hoveredId && hoveredId !== project.id,
          );
          const domain = project.liveUrl
            ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
            : project.status;

          return (
            <article
              key={project.id}
              className={`border-b border-[var(--border)] transition-opacity duration-300 ${
                isDimmed ? "opacity-45" : "opacity-100"
              }`}
            >
              <button
                type="button"
                onClick={() => toggleProject(project.id)}
                onPointerEnter={(event) => handleRowPointerEnter(event, project.id)}
                onPointerMove={positionPreview}
                aria-expanded={isOpen}
                aria-controls={`project-panel-${project.id}`}
                data-cursor={isOpen ? "Collapse" : "Explore"}
                className="group/row flex w-full items-center gap-3 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)] sm:gap-6 sm:py-6"
              >
                <span
                  className={`w-6 shrink-0 font-mono text-[10px] tracking-[0.16em] transition-colors duration-300 sm:w-8 sm:text-[11px] ${
                    isOpen
                      ? "text-[var(--accent-ink)]"
                      : "text-[var(--fg-subtle)] group-hover/row:text-[var(--accent-ink)]"
                  }`}
                >
                  {project.number}
                </span>

                <span
                  className={`min-w-0 flex-1 break-words font-serif text-[clamp(2rem,5.6vw,4.75rem)] leading-[1.02] transition-[color,transform] duration-500 group-hover/row:translate-x-1.5 group-hover/row:italic ${
                    isOpen
                      ? "italic text-[var(--fg)]"
                      : "text-[var(--fg-muted)] group-hover/row:text-[var(--fg)]"
                  }`}
                >
                  {project.title}
                </span>

                <span className="hidden max-w-[200px] shrink-0 items-center gap-2 truncate font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-subtle)] sm:flex">
                  <StatusDot tone={project.statusTone} />
                  <span className="truncate">{domain}</span>
                </span>

                <span
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? "rotate-180 border-[#A5F3FC] text-[var(--accent-ink)]"
                      : "border-[var(--border)] text-[var(--fg-subtle)] group-hover/row:border-[#A5F3FC] group-hover/row:text-[var(--accent-ink)]"
                  }`}
                >
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`project-panel-${project.id}`}
                    initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-8 pb-12 pt-2 lg:grid-cols-12 lg:items-start lg:gap-14">
                      <motion.div
                        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
                        className="lg:col-span-7"
                      >
                        <ProjectVisualFrame project={project} />
                      </motion.div>

                      <motion.div
                        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
                        className="lg:col-span-5"
                      >
                        <p className="text-base leading-[1.8] text-[var(--fg-muted)] sm:text-lg">
                          {project.summary}
                        </p>

                        <dl className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                          <MetaRow label="Focus">{project.category}</MetaRow>
                          <MetaRow label="Stack">
                            {project.stack.length > 0 ? (
                              <span className="font-mono text-xs">
                                {project.stack.join(" · ")}
                              </span>
                            ) : (
                              <span className="font-mono text-xs text-[var(--fg-subtle)]">
                                Pending confirmation
                              </span>
                            )}
                          </MetaRow>
                          <MetaRow label="Status">
                            <span className="inline-flex items-center gap-2 font-mono text-xs">
                              <StatusDot tone={project.statusTone} />
                              {project.status}
                            </span>
                          </MetaRow>
                        </dl>

                        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                          <Link
                            to={`/projects/${project.id}`}
                            data-cursor="Open case study"
                            className="group/case inline-flex items-center gap-2 rounded-full bg-[var(--pill-bg)] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--pill-fg)] transition hover:bg-[#A5F3FC] hover:text-[#050505] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                          >
                            Case Study
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/case:-translate-y-0.5 group-hover/case:translate-x-0.5" />
                          </Link>

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="group/live inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-ink)] transition-colors hover:border-[#A5F3FC]"
                            >
                              Live Site
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5" />
                            </a>
                          )}

                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="group/src inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                            >
                              Source
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/src:-translate-y-0.5 group-hover/src:translate-x-0.5" />
                            </a>
                          )}
                        </div>

                        {!project.liveUrl && !project.githubUrl && (
                          <p className="mt-4 font-mono text-[10px] leading-relaxed text-[var(--fg-subtle)]">
                            Public repository and live deployment links are not
                            published yet.
                          </p>
                        )}
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>

      {/* Floating procedural preview — pointer devices only, never a screenshot */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block"
        style={{ width: PREVIEW_WIDTH }}
      >
        <AnimatePresence>
          {showPreview && (
            <motion.div
              key={hoveredProject.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.28, ease: EASE }}
            >
              <ProjectVisualFrame project={hoveredProject} compact />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-subtle)]">
        {projectsData.length} projects · {projectsData.filter((p) => p.liveUrl).length}{" "}
        live · {projectsData.filter((p) => p.statusTone === "wip").length} in
        development
      </p>
    </section>
  );
}
