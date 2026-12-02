import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { navigationItems, personalInfo } from "../../data/portfolioData";

export default function Navbar({ introDone = true }) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const drawerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const homeItem = navigationItems.find((item) => item.id === "home");
  const contactItem = navigationItems.find((item) => item.id === "contact");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The drawer is a modal: it takes focus, keeps Tab inside, locks the page
  // behind it, and hands focus back to the trigger when it closes.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const opener = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || !drawerRef.current) return;

      const focusable = drawerRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !drawerRef.current.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !drawerRef.current.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, [menuOpen]);

  const handleNavClick = (event, item) => {
    if (!item) return;
    event.preventDefault();
    setMenuOpen(false);
    if (location.pathname === "/") {
      const target = document.getElementById(item.id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }
    navigate(`/#${item.id}`);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          introDone ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
        } ${
          scrolled
            ? "border-b border-[var(--border)] bg-[var(--bg-glass)] py-3.5 backdrop-blur-md"
            : "bg-transparent py-5"
        }`}
      >
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-10"
          aria-label="Primary navigation"
        >
          <Link
            to="/"
            onClick={(event) => handleNavClick(event, homeItem)}
            className="group inline-flex items-baseline gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
            aria-label={`${personalInfo.fullName} — Home`}
          >
            <span className="text-sm font-semibold tracking-tight text-[var(--fg)] transition-colors group-hover:text-[var(--accent-ink)] sm:text-base">
              Hussnia Mohammed
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)] sm:inline">
              ©{new Date().getFullYear()}
            </span>
          </Link>

          <ul className="hidden items-center gap-7 lg:flex">
            {navigationItems
              .filter((item) => item.id !== "home")
              .map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(event) => handleNavClick(event, item)}
                    className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--fg-muted)] transition-colors hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#A5F3FC] opacity-0 transition-opacity group-hover:opacity-100" />
                    {item.label}
                  </a>
                </li>
              ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] transition-colors hover:border-[#A5F3FC] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href="/#contact"
              onClick={(event) => handleNavClick(event, contactItem)}
              className="hidden items-center gap-1.5 rounded-full bg-[var(--pill-bg)] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--pill-fg)] transition-all hover:bg-[#A5F3FC] hover:text-[#050505] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:inline-flex"
            >
              Let&apos;s Connect
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              ref={menuButtonRef}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] transition-colors hover:border-[#A5F3FC] hover:text-[var(--accent-ink)] lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile navigation drawer — rendered outside the transformed header so it covers the viewport */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm lg:hidden"
          onMouseDown={() => setMenuOpen(false)}
        >
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
            onMouseDown={(event) => event.stopPropagation()}
            className="ml-auto flex h-full w-full max-w-xs flex-col justify-between border-l border-[var(--border)] bg-[var(--bg)] px-6 py-6"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--fg)]">
                {personalInfo.monogram} · Navigation
              </span>
              <button
                type="button"
                ref={closeButtonRef}
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ol className="flex flex-col gap-4 py-8">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(event) => handleNavClick(event, item)}
                    className="flex items-baseline gap-4 border-b border-[var(--border)] pb-3 text-xl font-medium text-[var(--fg)] transition-colors hover:text-[var(--accent-ink)]"
                  >
                    <span className="font-mono text-xs text-[var(--accent-ink)]">
                      {item.number}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>

            <div className="border-t border-[var(--border)] pt-4">
              <a
                href="/#contact"
                onClick={(event) => handleNavClick(event, contactItem)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--pill-bg)] px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--pill-fg)] transition hover:bg-[#A5F3FC] hover:text-[#050505]"
              >
                Let&apos;s Connect
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
