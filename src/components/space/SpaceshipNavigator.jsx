import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { navigationItems } from "../../data/portfolioData";
import { useTheme } from "../../context/ThemeContext";

export default function SpaceshipNavigator({ introDone = true }) {
  const { theme } = useTheme();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState("home");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const updateScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(ratio);

      if (location.pathname !== "/") return;

      const viewportFocus = window.innerHeight * 0.36;
      let current = navigationItems[0].id;

      for (let i = 0; i < navigationItems.length; i += 1) {
        const el = document.getElementById(navigationItems[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportFocus) {
          current = navigationItems[i].id;
        }
      }
      setActiveId(current);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [location.pathname]);

  const handleNavigate = (item) => {
    if (location.pathname !== "/") {
      navigate(`/#${item.id}`);
      window.setTimeout(() => {
        const target = document.getElementById(item.id);
        target?.scrollIntoView({ behavior: "smooth" });
      }, 60);
      return;
    }

    const target = document.getElementById(item.id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isDark = theme === "dark";
  const pct = Math.round(scrollProgress * 100);

  return (
    <>
      {/* Desktop & Tablet Left-Side Vertical Spaceship Rail */}
      <nav
        aria-label="Spaceship section scroll navigator"
        className={`fixed top-1/2 left-3 z-40 hidden -translate-y-1/2 flex-col items-center transition-opacity duration-500 md:flex lg:left-5 ${
          introDone ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="relative flex h-64 flex-col items-center justify-between py-1">
          {/* Orbital track rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-1/2 w-px -translate-x-1/2 bg-[var(--border)]"
          >
            <div
              className="w-full bg-[#A5F3FC] transition-[height] duration-100"
              style={{ height: `${pct}%` }}
            />
          </div>

          {/* Moving futuristic spaceship aligned to scroll progress */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 transition-[top] duration-100 ease-out"
            style={{ top: `${Math.max(4, Math.min(96, pct))}%` }}
          >
            <div
              className={`relative flex h-7 w-7 items-center justify-center rounded-full border backdrop-blur-sm ${
                isDark
                  ? "border-[#A5F3FC]/70 bg-[#050505]/90 shadow-[0_0_16px_rgba(165,243,252,0.45)]"
                  : "border-[#0E7490]/60 bg-white/95 shadow-[0_0_12px_rgba(14,116,144,0.22)]"
              }`}
            >
              {/* Thruster trail pointing upward as vessel descends */}
              <span
                className={`absolute -top-2.5 left-1/2 h-2.5 w-[2px] -translate-x-1/2 rounded-full ${
                  isDark
                    ? "bg-gradient-to-t from-[#A5F3FC] to-transparent"
                    : "bg-gradient-to-t from-[#0E7490] to-transparent"
                }`}
              />
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                className={isDark ? "text-white" : "text-[#050505]"}
              >
                <path
                  d="M12 21L6 9.5L12 12L18 9.5L12 21Z"
                  fill="currentColor"
                  stroke={isDark ? "#A5F3FC" : "#0E7490"}
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <circle
                  cx="12"
                  cy="14.5"
                  r="1.3"
                  fill={isDark ? "#A5F3FC" : "#0E7490"}
                />
              </svg>
            </div>
          </div>

          {/* Clickable Section Markers */}
          {navigationItems.map((item) => {
            const isActive = activeId === item.id && location.pathname === "/";
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item)}
                aria-label={`Jump to ${item.label} section`}
                aria-current={isActive ? "location" : undefined}
                data-cursor={item.label}
                className="nav-marker group relative z-10 flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                <span
                  className={`h-2 w-2 rounded-full border transition-all duration-200 ${
                    isActive
                      ? isDark
                        ? "scale-125 border-[#A5F3FC] bg-[#A5F3FC] shadow-[0_0_10px_#A5F3FC]"
                        : "scale-125 border-[#0E7490] bg-[#0E7490] shadow-[0_0_8px_rgba(14,116,144,0.4)]"
                      : "border-[var(--border-strong)] bg-[var(--bg)] group-hover:scale-125 group-hover:border-[#A5F3FC]"
                  }`}
                />
                {/* Hover/Focus Section Tag */}
                <span
                  className={`pointer-events-none absolute left-full ml-2.5 whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:opacity-100 ${
                    isActive
                      ? isDark
                        ? "border-[#A5F3FC]/60 bg-[#050505]/95 text-[#A5F3FC]"
                        : "border-[#0E7490]/50 bg-white/95 text-[#0E7490]"
                      : "border-[var(--border)] bg-[var(--bg-glass)] text-[var(--fg)] backdrop-blur-md"
                  }`}
                >
                  {item.number} · {item.label}
                </span>
              </button>
            );
          })}
        </div>

        <span
          aria-hidden="true"
          className="mt-3 font-mono text-[9px] tabular-nums tracking-[0.16em] text-[var(--fg-subtle)]"
        >
          {String(pct).padStart(2, "0")}%
        </span>
      </nav>

      {/* Mobile Compact Bottom Dock Navigator */}
      <nav
        aria-label="Mobile section navigator"
        className={`fixed inset-x-3 bottom-3 z-40 md:hidden transition-opacity duration-500 ${
          introDone ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-md flex-col gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-glass)] px-3 py-2 backdrop-blur-md shadow-lg">
          <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-[var(--border)]">
            <div
              className="h-full bg-[#A5F3FC] transition-[width] duration-100"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex items-center justify-between gap-1 overflow-x-auto">
            {navigationItems.map((item) => {
              const isActive = activeId === item.id && location.pathname === "/";
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item)}
                  aria-label={`Jump to ${item.label} section`}
                  aria-current={isActive ? "location" : undefined}
                  className={`inline-flex min-h-7 shrink-0 items-center justify-center rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition ${
                    isActive
                      ? "bg-[#A5F3FC] font-medium text-[#050505]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {item.number}
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
