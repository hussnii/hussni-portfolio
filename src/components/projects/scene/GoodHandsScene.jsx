import SceneStage from "./SceneStage";

/**
 * Good Hands — "Network of care".
 *
 * A constellation rather than a diagram: every node is a real 3D layer with its
 * own depth offset, so the network parallaxes under the pointer while the SVG
 * beneath carries the connective tissue. One travelling light runs along a
 * single arc; there is no second animation loop. Interface plates stay
 * conceptual (community, coordination, support) because the project's verified
 * feature list is deliberately short.
 */

const NODES = [
  { x: 18, y: 30, depth: 3.2, size: 1.6 },
  { x: 33, y: 52, depth: 5.4, size: 2.2 },
  { x: 46, y: 24, depth: 2.4, size: 1.4 },
  { x: 52, y: 46, depth: 7, size: 3.4, hub: true },
  { x: 66, y: 30, depth: 4.2, size: 1.8 },
  { x: 78, y: 48, depth: 2.8, size: 1.5 },
  { x: 72, y: 66, depth: 6, size: 2 },
  { x: 40, y: 70, depth: 3.6, size: 1.6 },
  { x: 24, y: 62, depth: 4.8, size: 1.3 },
  { x: 86, y: 26, depth: 3, size: 1.2 },
];

const EDGES = [
  [0, 2],
  [2, 3],
  [3, 1],
  [1, 8],
  [1, 7],
  [3, 4],
  [4, 5],
  [3, 6],
  [7, 6],
  [5, 9],
  [4, 9],
  [8, 7],
  [0, 1],
  [5, 6],
];

// SVG space is 100 x 62.5 (the plate's 16:10 canvas).
const toSvg = (node) => [node.x, node.y * 0.625];

const ARCS = [
  "M 6 34 Q 26 4 50 22",
  "M 30 60 Q 46 34 62 16",
  "M 58 62 Q 74 44 94 38",
];

const PLATE = {
  border: "1px solid var(--scene-line)",
  background: "var(--scene-glass)",
  boxShadow: "0 2em 4.4em -1.4em var(--scene-shadow)",
  borderRadius: "0.4em",
  padding: "1.3em 1.4em",
};

export default function GoodHandsScene() {
  return (
    <SceneStage>
      {/* Warm centre glow behind the constellation */}
      <div
        style={{
          position: "absolute",
          left: "26em",
          top: "6em",
          width: "58em",
          height: "50em",
          borderRadius: "999px",
          background:
            "radial-gradient(circle at 50% 50%, var(--scene-glow), transparent 66%)",
        }}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 100 62.5"
        preserveAspectRatio="none"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g stroke="var(--scene-line)" strokeWidth="0.16" strokeLinecap="round">
          {EDGES.map(([from, to], index) => {
            const [x1, y1] = toSvg(NODES[from]);
            const [x2, y2] = toSvg(NODES[to]);
            return (
              <line
                key={index}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                opacity={0.45 + (index % 4) * 0.12}
              />
            );
          })}
        </g>

        <g
          fill="none"
          stroke="var(--scene-line-soft)"
          strokeWidth="0.12"
          strokeDasharray="0.5 2.4"
        >
          {ARCS.map((arc) => (
            <path key={arc} d={arc} />
          ))}
        </g>

        {/* Travelling light along one connection */}
        <path
          d="M 18 18.75 Q 32 6 52 28.75"
          fill="none"
          stroke="var(--accent-ink)"
          strokeWidth="0.45"
          strokeLinecap="round"
          strokeDasharray="3 120"
          style={{ animation: "sceneDash 14s linear infinite" }}
        />

        {/* Concentric rings around the main hub */}
        <g
          fill="none"
          stroke="var(--scene-line)"
          transform="translate(52 28.75)"
          style={{
            transformBox: "fill-box",
            transformOrigin: "center",
            animation: "sceneOrbit 96s linear infinite",
          }}
        >
          <circle r="7" strokeDasharray="0.6 1.6" />
          <circle r="11.5" strokeDasharray="2 3.4" opacity="0.7" />
        </g>
        <circle
          cx="52"
          cy="28.75"
          r="15.5"
          fill="none"
          stroke="var(--scene-line-soft)"
          strokeWidth="0.12"
        />
      </svg>

      {/* Nodes as real depth layers */}
      {NODES.map((node, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            left: `${node.x}%`,
            top: `${node.y}%`,
            width: `${node.size}em`,
            height: `${node.size}em`,
            transform: `translate(-50%, -50%) translate3d(calc(var(--mx) * ${node.depth}em), calc(var(--my) * ${node.depth}em), ${node.depth}em)`,
            transformStyle: "preserve-3d",
          }}
        >
          <span
            style={{
              position: "absolute",
              inset: node.hub ? "-140%" : "-85%",
              borderRadius: "999px",
              border: "1px solid var(--scene-line)",
              background:
                "radial-gradient(circle, var(--scene-glow), transparent 70%)",
              animation: node.hub ? "sceneBreathe 8s ease-in-out infinite" : undefined,
            }}
          />
          <span
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "999px",
              border: "1px solid var(--accent-ink)",
              background: "var(--scene-face)",
            }}
          />
          <span
            style={{
              position: "absolute",
              inset: "34%",
              borderRadius: "999px",
              background: "var(--accent-ink)",
              opacity: node.hub ? 0.9 : 0.6,
            }}
          />
        </div>
      ))}

      {/* Floating interface plates */}
      <div
        className="scene-layer scene-detail"
        style={{
          left: "5.2em",
          top: "6.2em",
          width: "22em",
          transform:
            "translateZ(16em) translate3d(calc(var(--mx) * -2.2em), calc(var(--my) * -1.5em), 0)",
        }}
      >
        <div className="scene-bob" style={{ animationDelay: "-2s" }}>
          <div style={PLATE}>
            <p
              className="font-mono"
              style={{
                fontSize: "1.55em",
                letterSpacing: "0.16em",
                color: "var(--accent-ink)",
              }}
            >
              COMMUNITY
            </p>
            <div style={{ marginTop: "0.9em", display: "grid", gap: "0.7em" }}>
              {[74, 92, 58].map((width, index) => (
                <div
                  key={index}
                  style={{ display: "flex", alignItems: "center", gap: "0.7em" }}
                >
                  <span
                    style={{
                      width: "0.45em",
                      height: "0.45em",
                      borderRadius: "999px",
                      background: "var(--accent-ink)",
                      opacity: 0.7,
                    }}
                  />
                  <span
                    style={{
                      height: "0.38em",
                      width: `${width}%`,
                      borderRadius: "999px",
                      background: "var(--scene-line-soft)",
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="scene-layer scene-detail"
        style={{
          left: "68em",
          top: "48em",
          width: "25em",
          transform:
            "translateZ(9em) translate3d(calc(var(--mx) * -1.2em), calc(var(--my) * -1.6em), 0)",
        }}
      >
        <div className="scene-bob" style={{ animationDelay: "-7s" }}>
          <div style={PLATE}>
            <p
              className="font-mono"
              style={{
                fontSize: "1.55em",
                letterSpacing: "0.16em",
                color: "var(--fg-subtle)",
              }}
            >
              COORDINATION
            </p>
            <div
              style={{
                marginTop: "0.9em",
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "0.5em",
              }}
            >
              {[0, 1, 2, 3].map((cell) => (
                <span
                  key={cell}
                  style={{
                    height: "1.5em",
                    borderRadius: "0.2em",
                    border: "1px solid var(--scene-line-soft)",
                    background: cell === 2 ? "var(--scene-face)" : "transparent",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="scene-detail"
        style={{
          position: "absolute",
          left: "5.2em",
          bottom: "4.4em",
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
          NETWORK OF CARE
        </span>
      </div>
    </SceneStage>
  );
}
