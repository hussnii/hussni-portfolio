import SceneStage from "./SceneStage";

/**
 * SpareFlow — "Stockroom at depth".
 *
 * A true isometric stockroom: one tilted floor plane, stacked crate cuboids
 * built from the shared `.scene-box` primitive, and two floating interface
 * plates at different depths. Everything is CSS 3D — no WebGL context, no
 * second animation loop. The panel copy stays structural (bins, SKUs, tenant
 * isolation) because no verified dashboard screenshot exists yet.
 */

const CRATES = [
  { x: 0, y: 0, z: 0, lit: false },
  { x: 0, y: 0, z: 8.9, lit: true },
  { x: 10.6, y: 0, z: 0, lit: false },
  { x: 10.6, y: 0, z: 8.9, lit: false },
  { x: 21.2, y: 0, z: 0, lit: true },
  { x: 21.2, y: 0, z: 8.9, lit: false },
  { x: 31.8, y: 0, z: 0, lit: false },
  { x: 5.3, y: 10.6, z: 0, lit: false },
  { x: 15.9, y: 10.6, z: 0, lit: false },
  { x: 26.5, y: 10.6, z: 0, lit: true },
];

const FLOATING_PARTS = [
  { left: 24, top: 9, z: 24, size: 2.8, delay: 0 },
  { left: 30, top: 19, z: 34, size: 1.7, delay: 2.5 },
  { left: 90, top: 22, z: 30, size: 2.1, delay: 1.4 },
  { left: 33, top: 3, z: 16, size: 1.9, delay: 3.8 },
  { left: 63, top: 12, z: 12, size: 1.4, delay: 5.1 },
];

const LEDGER_ROWS = [
  [82, 46],
  [64, 30],
  [90, 58],
  [48, 36],
];

const TENANTS = ["A", "B", "C"];

const PLATE_STYLE = {
  border: "1px solid var(--scene-line)",
  background: "var(--scene-glass)",
  boxShadow: "0 2.4em 5em -1.4em var(--scene-shadow)",
  borderRadius: "0.4em",
};

export default function SpareFlowScene() {
  return (
    <SceneStage>
      {/* Atmospheric backlight */}
      <div
        style={{
          position: "absolute",
          left: "32em",
          top: "-10em",
          width: "80em",
          height: "58em",
          borderRadius: "999px",
          background:
            "radial-gradient(circle at 50% 50%, var(--scene-glow), transparent 68%)",
          filter: "blur(0.3em)",
        }}
      />

      {/* Floor plane, receding into the dark */}
      <div
        style={{
          position: "absolute",
          left: "-25em",
          top: "24em",
          width: "150em",
          height: "112em",
          transform: "rotateX(74deg) rotateZ(-24deg)",
          transformOrigin: "50% 0%",
          backgroundImage:
            "linear-gradient(to right, var(--scene-line-soft) 1px, transparent 1px), linear-gradient(to bottom, var(--scene-line-soft) 1px, transparent 1px)",
          backgroundSize: "6em 6em",
          opacity: 0.42,
          maskImage:
            "radial-gradient(ellipse at 50% 18%, #000 8%, transparent 62%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 18%, #000 8%, transparent 62%)",
        }}
      />

      {/* Stockroom: crates stacked one level deep */}
      <div
        style={{
          position: "absolute",
          left: "7em",
          top: "29em",
          width: "46em",
          height: "24em",
          transformStyle: "preserve-3d",
          transform:
            "translate3d(calc(var(--mx) * 1.8em), calc(var(--my) * 1.8em), 0) rotateX(60deg) rotateZ(-45deg)",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "-2em",
            top: "-2em",
            width: "48em",
            height: "25em",
            border: "1px solid var(--scene-line-soft)",
            background: "var(--scene-face)",
          }}
        />
        {CRATES.map((crate, index) => (
          <div
            key={index}
            className="scene-box"
            style={{
              left: `${crate.x}em`,
              top: `${crate.y}em`,
              width: "8.5em",
              height: "8.5em",
              transform: `translateZ(${crate.z}em)`,
              background: crate.lit ? "var(--scene-glow)" : "var(--scene-face)",
              borderColor: crate.lit ? "var(--accent-ink)" : "var(--scene-line)",
            }}
          />
        ))}
      </div>

      {/* Spare parts floating out of the aisles */}
      {FLOATING_PARTS.map((part, index) => (
        <div
          key={index}
          className="scene-box"
          style={{
            left: `${part.left}em`,
            top: `${part.top}em`,
            width: `${part.size}em`,
            height: `${part.size}em`,
            transform: `translate3d(calc(var(--mx) * ${part.z / 5}em), calc(var(--my) * ${part.z / 5}em), ${part.z}em)`,
            animation: `sceneDrift ${11 + index * 1.6}s ease-in-out infinite`,
            animationDelay: `${part.delay}s`,
            background: "var(--scene-face)",
          }}
        />
      ))}

      {/* Primary ledger plate */}
      <div
        className="scene-layer scene-detail"
        style={{
          left: "46em",
          top: "4.5em",
          width: "40em",
          transform:
            "translateZ(22em) translate3d(calc(var(--mx) * -2.6em), calc(var(--my) * -1.8em), 0)",
        }}
      >
        <div className="scene-bob" style={{ animationDelay: "-1.5s" }}>
          <div style={{ ...PLATE_STYLE, padding: "1.7em 1.8em" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1em",
              }}
            >
              <span
                className="font-mono"
                style={{
                  fontSize: "1.8em",
                  letterSpacing: "0.18em",
                  color: "var(--accent-ink)",
                }}
              >
                SPAREFLOW
              </span>
              <span style={{ display: "inline-flex", gap: "0.45em" }}>
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    style={{
                      width: "0.55em",
                      height: "0.55em",
                      borderRadius: "999px",
                      border: "1px solid var(--scene-line)",
                    }}
                  />
                ))}
              </span>
            </div>
            <p
              className="font-mono"
              style={{
                marginTop: "0.55em",
                fontSize: "1.55em",
                letterSpacing: "0.15em",
                color: "var(--fg-subtle)",
              }}
            >
              MULTI-TENANT INVENTORY
            </p>

            <div
              style={{
                marginTop: "1.5em",
                display: "grid",
                gap: "0.95em",
              }}
            >
              {LEDGER_ROWS.map(([primary, secondary], row) => (
                <div
                  key={row}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 5.5em",
                    alignItems: "center",
                    gap: "1.2em",
                  }}
                >
                  <span
                    style={{
                      display: "block",
                      height: "0.5em",
                      width: `${primary}%`,
                      borderRadius: "999px",
                      background: "var(--accent-ink)",
                      opacity: 0.5,
                    }}
                  />
                  <span
                    style={{
                      display: "block",
                      height: "0.4em",
                      width: `${secondary}%`,
                      borderRadius: "999px",
                      background: "var(--scene-line-soft)",
                    }}
                  />
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: "1.6em",
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "0.9em",
                borderTop: "1px solid var(--scene-line-soft)",
                paddingTop: "1.1em",
              }}
            >
              {["BINS", "SKU", "TENANT"].map((label) => (
                <span
                  key={label}
                  className="font-mono"
                  style={{
                    fontSize: "1.4em",
                    letterSpacing: "0.15em",
                    color: "var(--fg-subtle)",
                  }}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tenant isolation plate, set further back */}
      <div
        className="scene-layer scene-detail"
        style={{
          left: "68em",
          top: "32em",
          width: "25em",
          transform:
            "translateZ(11em) translate3d(calc(var(--mx) * -1.4em), calc(var(--my) * -1em), 0)",
        }}
      >
        <div className="scene-bob" style={{ animationDelay: "-5.5s" }}>
          <div style={{ ...PLATE_STYLE, padding: "1.4em 1.5em" }}>
            <p
              className="font-mono"
              style={{
                fontSize: "1.55em",
                letterSpacing: "0.16em",
                color: "var(--accent-ink)",
              }}
            >
              TENANT ISOLATION
            </p>
            <div
              style={{
                marginTop: "1.1em",
                display: "grid",
                gap: "0.8em",
              }}
            >
              {TENANTS.map((tenant, index) => (
                <div
                  key={tenant}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.8em",
                    border: "1px solid var(--scene-line-soft)",
                    borderRadius: "0.3em",
                    padding: "0.6em 0.7em",
                    background: index === 1 ? "var(--scene-face)" : "transparent",
                  }}
                >
                  <span
                    className="font-mono"
                    style={{ fontSize: "1.4em", color: "var(--accent-ink)" }}
                  >
                    {tenant}
                  </span>
                  <span
                    style={{
                      flex: 1,
                      height: "0.4em",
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
          STOCKROOM AT DEPTH
        </span>
      </div>
    </SceneStage>
  );
}
