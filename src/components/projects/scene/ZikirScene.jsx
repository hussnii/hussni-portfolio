import SceneStage from "./SceneStage";

/**
 * Zikir Counter — "The Centre".
 *
 * The quietest of the four plates: concentric rings, one slow counter-rotation,
 * a single floating counter surface and a lot of empty air. No Arabic text and no
 * invented devotional copy — only the verified count display and reset
 * affordance of the live utility, rendered as an illustration.
 */

const RINGS = [
  { r: 14, dash: "0.8 2.2", opacity: 0.9 },
  { r: 20, dash: "3 4", opacity: 0.6 },
  { r: 27, dash: "0.6 3", opacity: 0.5 },
  { r: 35, dash: "2.5 6", opacity: 0.4 },
  { r: 44, dash: "0.5 4", opacity: 0.3 },
  { r: 49, dash: "1.5 10", opacity: 0.22 },
];

const ORBIT_DOTS = [
  { left: "-0.35em", top: "-19em" },
  { left: "-13.5em", top: "12.5em" },
  { left: "15em", top: "-8em" },
  { left: "4em", top: "17.5em" },
];

export default function ZikirScene() {
  return (
    <SceneStage>
      <div
        style={{
          position: "absolute",
          left: "18em",
          top: "-4em",
          width: "64em",
          height: "64em",
          borderRadius: "999px",
          background:
            "radial-gradient(circle at 50% 50%, var(--scene-glow), transparent 64%)",
        }}
      />

      {/* Concentric rings, kept square so they stay circular on any plate */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: "90em",
          height: "90em",
          transform: "translate(-50%, -50%)",
        }}
      >
        <g
          fill="none"
          stroke="var(--scene-line)"
          strokeWidth="0.16"
          style={{
            transformBox: "fill-box",
            transformOrigin: "center",
            animation: "sceneOrbit 120s linear infinite",
          }}
        >
          {RINGS.map((ring) => (
            <circle
              key={ring.r}
              cx="50"
              cy="50"
              r={ring.r}
              strokeDasharray={ring.dash}
              opacity={ring.opacity}
            />
          ))}
        </g>

        <g
          fill="none"
          stroke="var(--accent-ink)"
          strokeWidth="0.22"
          opacity="0.45"
          style={{
            transformBox: "fill-box",
            transformOrigin: "center",
            animation: "sceneOrbit 78s linear infinite reverse",
          }}
        >
          <circle cx="50" cy="50" r="20" strokeDasharray="14 76" />
          <circle cx="50" cy="50" r="35" strokeDasharray="8 130" />
        </g>

        <g stroke="var(--scene-line)" strokeWidth="0.12" opacity="0.65">
          {Array.from({ length: 32 }, (_, index) => {
            const angle = (index / 32) * Math.PI * 2;
            const inner = index % 4 === 0 ? 28.5 : 31;
            const outer = 35;
            return (
              <line
                key={index}
                x1={50 + Math.cos(angle) * inner}
                y1={50 + Math.sin(angle) * inner}
                x2={50 + Math.cos(angle) * outer}
                y2={50 + Math.sin(angle) * outer}
              />
            );
          })}
        </g>
      </svg>

      {/* Orbiting quiet particles */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: "1px",
          height: "1px",
          animation: "sceneOrbit 64s linear infinite",
        }}
      >
        {ORBIT_DOTS.map((dot, index) => (
          <span
            key={index}
            style={{
              position: "absolute",
              left: dot.left,
              top: dot.top,
              width: "0.6em",
              height: "0.6em",
              borderRadius: "999px",
              background: "var(--accent-ink)",
              opacity: index === 0 ? 0.85 : 0.45,
            }}
          />
        ))}
      </div>

      {/* Floating counter surface */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: "23em",
          height: "23em",
          transform:
            "translate(-50%, -50%) translate3d(calc(var(--mx) * -1.8em), calc(var(--my) * -1.8em), 8em)",
        }}
      >
        <div
          className="scene-bob"
          style={{
            position: "absolute",
            inset: 0,
            animationDelay: "-3s",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "999px",
              border: "1px solid var(--scene-line)",
              background:
                "radial-gradient(circle at 38% 28%, var(--scene-face), transparent 68%), var(--scene-glass)",
              boxShadow:
                "0 2.4em 5em -1.6em var(--scene-shadow), inset 0 0 5em -1em var(--scene-glow)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5em",
            }}
          >
            <span
              className="font-mono"
              style={{
                fontSize: "1.55em",
                letterSpacing: "0.3em",
                color: "var(--accent-ink)",
                textIndent: "0.3em",
              }}
            >
              COUNT
            </span>
            <span
              className="font-serif"
              style={{
                fontSize: "11.5em",
                lineHeight: 0.82,
                color: "var(--fg)",
              }}
            >
              0
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "flex-end",
                gap: "0.35em",
                marginTop: "0.6em",
              }}
            >
              {Array.from({ length: 9 }, (_, index) => (
                <span
                  key={index}
                  style={{
                    width: "0.12em",
                    height: index % 3 === 0 ? "1.1em" : "0.6em",
                    background: "var(--fg-subtle)",
                    opacity: index % 3 === 0 ? 0.9 : 0.5,
                  }}
                />
              ))}
            </span>
          </div>
        </div>
      </div>

      {/* Vertical measure, set into the left margin */}
      <div
        className="scene-detail"
        style={{
          position: "absolute",
          left: "5.5em",
          top: "50%",
          transform: "translateY(-50%)",
          display: "grid",
          gap: "0.85em",
        }}
      >
        {Array.from({ length: 9 }, (_, index) => (
          <span
            key={index}
            style={{
              width: index % 3 === 0 ? "2.4em" : "1.2em",
              height: "1px",
              background: index % 3 === 0 ? "var(--accent-ink)" : "var(--scene-line-soft)",
              opacity: index % 3 === 0 ? 0.7 : 0.6,
            }}
          />
        ))}
      </div>

      <div
        className="scene-detail"
        style={{
          position: "absolute",
          left: "4.5em",
          top: "4.5em",
          display: "flex",
          alignItems: "center",
          gap: "0.8em",
        }}
      >
        <span
          style={{ width: "2.6em", height: "1px", background: "var(--scene-line-soft)" }}
        />
        <span
          className="font-mono"
          style={{
            fontSize: "1.7em",
            letterSpacing: "0.24em",
            color: "var(--fg-subtle)",
          }}
        >
          THE CENTRE
        </span>
      </div>

      <div
        className="scene-detail"
        style={{
          position: "absolute",
          right: "4.5em",
          bottom: "4.2em",
          display: "flex",
          alignItems: "center",
          gap: "0.7em",
        }}
      >
        <span
          className="font-mono"
          style={{
            fontSize: "1.45em",
            letterSpacing: "0.2em",
            color: "var(--fg-subtle)",
          }}
        >
          DISTRACTION-FREE COUNTING
        </span>
      </div>
    </SceneStage>
  );
}
