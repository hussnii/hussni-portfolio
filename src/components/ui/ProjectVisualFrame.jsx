import { getProjectScene } from "../projects/scene/sceneRegistry";

/**
 * The single project plate used by the index, the expanded panel and every
 * case study. It keeps its original props so no Phase 6A call site changes.
 *
 * The artwork is now delegated to the per-project scene in `sceneRegistry`, so
 * each project has one consistent visual identity everywhere it appears. Every
 * plate is a concept illustration, and it says so on the artwork itself.
 */
function ScenePlate({ project }) {
  const scene = getProjectScene(project.id);
  if (!scene) return null;
  const Scene = scene.Component;
  return <Scene />;
}

export default function ProjectVisualFrame({ project, size = "index", compact = false }) {
  const isHero = size === "hero";
  const isLive = project.statusTone === "live";
  const isWip = project.statusTone === "wip";
  const domain = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `${project.id}.schematic`;

  // Compact plate: the hovering preview on the projects index.
  if (compact) {
    return (
      <figure className="overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
        <div className="relative aspect-[4/3] overflow-hidden">
          <ScenePlate project={project} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-transparent opacity-90"
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-4">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
              {project.number} · Illustrative
            </span>
            <div>
              <p className="font-serif text-2xl italic leading-none text-[var(--fg)]">
                {project.title}
              </p>
              <p className="mt-1.5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-[var(--fg-muted)]">
                {project.category}
              </p>
            </div>
          </div>
        </div>
      </figure>
    );
  }

  return (
    <figure className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]">
      {/* Plate chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2 w-2 rounded-full bg-[#A5F3FC]/70" />
        </div>
        <span className="truncate font-mono text-[10px] tracking-[0.14em] text-[var(--fg-muted)]">
          {domain}
        </span>
        <span className="flex shrink-0 items-center gap-2.5">
          <span className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--fg-subtle)] sm:inline">
            Illustrative
          </span>
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full ${
              isLive
                ? "bg-[#A5F3FC] shadow-[0_0_8px_#A5F3FC]"
                : isWip
                  ? "bg-amber-400"
                  : "bg-[var(--fg-subtle)]"
            }`}
          />
        </span>
      </div>

      {/* Per-project 3D scene — never a fabricated screenshot */}
      <div
        className={`relative overflow-hidden ${isHero ? "aspect-[16/9]" : "aspect-[16/10]"}`}
      >
        <ScenePlate project={project} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg-elevated)]/55 via-transparent to-transparent"
        />
      </div>

      <figcaption className="flex items-start gap-2 border-t border-[var(--border)] px-4 py-3 font-mono text-[10px] leading-relaxed text-[var(--fg-subtle)]">
        <span aria-hidden="true" className="mt-1 h-1 w-1 shrink-0 rounded-full bg-[#A5F3FC]" />
        <span>{project.screenshotNote}</span>
      </figcaption>
    </figure>
  );
}
