import { useEffect, useRef, useState } from "react";
import { useTheme } from "../../context/ThemeContext";

const TRAIL_COUNT = 8;
const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, summary, [data-cursor]';

export default function OrbitCursor() {
  const { theme } = useTheme();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const trailRefs = useRef([]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateAvailability = () => {
      const isTouch = "ontouchstart" in window && !finePointerQuery.matches;
      const shouldEnable =
        finePointerQuery.matches && !reducedMotionQuery.matches && !isTouch;
      setEnabled(shouldEnable);
      if (!shouldEnable) {
        document.documentElement.classList.remove("custom-cursor-active");
      }
    };

    updateAvailability();
    finePointerQuery.addEventListener("change", updateAvailability);
    reducedMotionQuery.addEventListener("change", updateAvailability);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      finePointerQuery.removeEventListener("change", updateAvailability);
      reducedMotionQuery.removeEventListener("change", updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let hasMoved = false;
    let rafId = null;

    const trail = Array.from({ length: TRAIL_COUNT }, () => ({ x: -100, y: -100 }));

    const handleMouseMove = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      if (!hasMoved) {
        hasMoved = true;
        ringX = mouseX;
        ringY = mouseY;
        trail.forEach((pt) => {
          pt.x = mouseX;
          pt.y = mouseY;
        });
        document.documentElement.classList.add("custom-cursor-active");
      }

      if (dotRef.current) {
        dotRef.current.style.opacity = "1";
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = event.target instanceof Element ? event.target.closest(INTERACTIVE_SELECTOR) : null;
      if (target) {
        setIsHovering(true);
        const customLabel = target.getAttribute("data-cursor");
        setLabel(customLabel || "");
      } else {
        setIsHovering(false);
        setLabel("");
      }
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeave = () => {
      if (ringRef.current) ringRef.current.style.opacity = "0";
      if (dotRef.current) dotRef.current.style.opacity = "0";
      trailRefs.current.forEach((el) => {
        if (el) el.style.opacity = "0";
      });
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (ringRef.current && hasMoved) {
        ringRef.current.style.opacity = "1";
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      let prevX = mouseX;
      let prevY = mouseY;
      for (let i = 0; i < TRAIL_COUNT; i += 1) {
        const pt = trail[i];
        pt.x += (prevX - pt.x) * 0.34;
        pt.y += (prevY - pt.y) * 0.34;
        prevX = pt.x;
        prevY = pt.y;

        const el = trailRefs.current[i];
        if (el && hasMoved) {
          const fade = (1 - i / TRAIL_COUNT) * 0.48;
          const scale = 1 - i * 0.08;
          el.style.opacity = String(fade);
          el.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%) scale(${scale})`;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isDark = theme === "dark";

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      {/* Fading star-particle trail */}
      {Array.from({ length: TRAIL_COUNT }).map((_, index) => (
        <span
          key={index}
          ref={(el) => {
            trailRefs.current[index] = el;
          }}
          style={{ opacity: 0 }}
          className={`fixed top-0 left-0 h-1 w-1 rounded-full ${
            isDark ? "bg-[#A5F3FC]/70" : "bg-[#0E7490]/45"
          }`}
        />
      ))}

      {/* Orbiting outer ring */}
      <div
        ref={ringRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 will-change-transform"
      >
        <div
          className={`relative flex items-center justify-center rounded-full border transition-all duration-200 ease-out ${
            isHovering
              ? isDark
                ? "h-12 w-12 border-[#A5F3FC] bg-[#A5F3FC]/10 shadow-[0_0_24px_rgba(165,243,252,0.45)]"
                : "h-12 w-12 border-[#0E7490] bg-[#A5F3FC]/25 shadow-[0_0_18px_rgba(14,116,144,0.28)]"
              : isDark
                ? "h-8 w-8 border-white/75 shadow-[0_0_12px_rgba(255,255,255,0.18)]"
                : "h-8 w-8 border-[#050505]/65 shadow-[0_0_10px_rgba(5,5,5,0.12)]"
          } ${isPressed ? "scale-90" : "scale-100"}`}
        >
          {/* Orbiting satellite blip */}
          <span
            className="absolute inset-0 animate-spin"
            style={{ animationDuration: isHovering ? "3s" : "6s" }}
          >
            <span
              className={`absolute -top-[2.5px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full ${
                isDark ? "bg-[#A5F3FC]" : "bg-[#0E7490]"
              }`}
            />
          </span>

          {label && (
            <span
              className={`absolute left-full ml-3 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] backdrop-blur-md ${
                isDark
                  ? "border-[#A5F3FC]/50 bg-[#050505]/90 text-[#A5F3FC]"
                  : "border-[#0E7490]/40 bg-white/95 text-[#0E7490]"
              }`}
            >
              {label}
            </span>
          )}
        </div>
      </div>

      {/* Central glowing point */}
      <div
        ref={dotRef}
        style={{ opacity: 0 }}
        className={`fixed top-0 left-0 h-1.5 w-1.5 rounded-full transition-transform duration-75 will-change-transform ${
          isHovering
            ? isDark
              ? "bg-[#A5F3FC] shadow-[0_0_12px_#A5F3FC]"
              : "bg-[#0E7490] shadow-[0_0_8px_rgba(14,116,144,0.5)]"
            : isDark
              ? "bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]"
              : "bg-[#050505]"
        }`}
      />
    </div>
  );
}
