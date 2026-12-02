import { useRef } from "react";
import { useInViewPause } from "../../lib/sceneHooks";

/**
 * The closing scene's backdrop: three slow orbital rings, a soft core and a
 * sparse star field, anchored to the upper right so the rings sit behind empty
 * space instead of across the headline and the form.
 *
 * One SVG plus one CSS loop per ring — no canvas, no RAF — and every loop
 * pauses while the section is off-screen.
 */

const STARS = [
  { left: 8, top: 16, size: 2, opacity: 0.45 },
  { left: 16, top: 58, size: 1, opacity: 0.3 },
  { left: 27, top: 30, size: 1, opacity: 0.26 },
  { left: 36, top: 8, size: 2, opacity: 0.4 },
  { left: 44, top: 72, size: 1, opacity: 0.26 },
  { left: 55, top: 18, size: 1, opacity: 0.3 },
  { left: 63, top: 62, size: 2, opacity: 0.32 },
  { left: 72, top: 12, size: 1, opacity: 0.4 },
  { left: 79, top: 48, size: 2, opacity: 0.34 },
  { left: 86, top: 26, size: 1, opacity: 0.26 },
  { left: 92, top: 66, size: 1, opacity: 0.34 },
  { left: 96, top: 38, size: 1, opacity: 0.2 },
  { left: 5, top: 84, size: 1, opacity: 0.22 },
  { left: 48, top: 90, size: 1, opacity: 0.2 },
];

export default function ContactBeacon() {
  const beaconRef = useRef(null);
  useInViewPause(beaconRef, "180px");

  return (
    <div
      ref={beaconRef}
      aria-hidden="true"
      className="contact-beacon pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div
        className="absolute -top-[18%] right-[-14%] h-[min(110vw,760px)] w-[min(110vw,760px)] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, var(--accent-glow), transparent 64%)",
          opacity: 0.3,
        }}
      />

      <div className="absolute -top-[10%] right-[-10%] w-[min(82vw,780px)]">
        <svg viewBox="0 0 400 400" className="h-auto w-full">
          <g
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="0.5"
            opacity="0.65"
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
              animation: "sceneOrbit 240s linear infinite",
            }}
          >
            <ellipse cx="200" cy="200" rx="186" ry="62" strokeDasharray="1 9" />
            <ellipse cx="200" cy="200" rx="146" ry="110" strokeDasharray="2 11" />
            <ellipse cx="200" cy="200" rx="88" ry="158" strokeDasharray="1 8" />
          </g>

          <g
            fill="none"
            stroke="var(--accent-ink)"
            strokeWidth="0.7"
            opacity="0.24"
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
              animation: "sceneOrbit 150s linear infinite reverse",
            }}
          >
            <ellipse cx="200" cy="200" rx="168" ry="96" strokeDasharray="30 220" />
            <ellipse cx="200" cy="200" rx="112" ry="140" strokeDasharray="16 190" />
          </g>

        </svg>
      </div>

      {STARS.map((star, index) => (
        <span
          key={index}
          className="absolute rounded-full bg-[var(--fg)]"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animation:
              index % 5 === 0
                ? "sceneBreathe 11s ease-in-out infinite"
                : undefined,
            animationDelay: `${(index % 7) * 0.8}s`,
          }}
        />
      ))}
    </div>
  );
}
