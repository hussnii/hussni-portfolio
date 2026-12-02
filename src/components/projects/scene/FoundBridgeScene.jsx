import SceneStage from "./SceneStage";

/**
 * FoundBridge — "The globe".
 *
 * A genuine CSS-3D wireframe sphere: eight meridian rings and five latitude
 * rings rotating on one slow loop, with location markers placed by spherical
 * projection so they travel with the globe. Marker labels are deliberately
 * numeric — no real universities, regions or matching results are implied.
 *
 * FoundBridge is in development, so the plate states plainly that AI-assisted
 * matching is planned and not implemented.
 */

const RADIUS = 21;

const MERIDIANS = [0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5];

const LATITUDES = [-60, -30, 0, 30, 60].map((lat) => {
  const radians = (lat * Math.PI) / 180;
  return {
    lat,
    diameter: 2 * RADIUS * Math.cos(radians),
    offset: RADIUS * Math.sin(radians),
  };
});

const MARKERS = [
  { lat: 38, lon: 22, delay: "0s" },
  { lat: 12, lon: -64, delay: "-2.4s" },
  { lat: -26, lon: 44, delay: "-4.1s" },
  { lat: 54, lon: -112, delay: "-1.2s" },
  { lat: -42, lon: -18, delay: "-6s" },
].map((marker, index) => {
  const lat = (marker.lat * Math.PI) / 180;
  const lon = (marker.lon * Math.PI) / 180;
  return {
    ...marker,
    index,
    x: RADIUS * Math.cos(lat) * Math.sin(lon),
    y: -RADIUS * Math.sin(lat),
    z: RADIUS * Math.cos(lat) * Math.cos(lon),
  };
});

const PLATE = {
  border: "1px solid var(--scene-line)",
  background: "var(--scene-glass)",
  boxShadow: "0 2em 4.6em -1.4em var(--scene-shadow)",
  borderRadius: "0.4em",
  padding: "1.3em 1.4em",
};

const INDEX_ROWS = [72, 54, 86, 63];

export default function FoundBridgeScene() {
  return (
    <SceneStage>
      <div
        style={{
          position: "absolute",
          left: "9em",
          top: "-2em",
          width: "62em",
          height: "58em",
          borderRadius: "999px",
          background:
            "radial-gradient(circle at 48% 46%, var(--scene-glow), transparent 66%)",
        }}
      />

      {/* Technical frame around the globe */}
      <div
        className="scene-detail"
        style={{
          position: "absolute",
          left: "4.5em",
          top: "3.5em",
          width: "48em",
          height: "48em",
          border: "1px solid var(--scene-line-soft)",
          opacity: 0.7,
        }}
      >
        {[
          { top: "-1px", left: "-1px", borderTop: "1px solid var(--accent-ink)", borderLeft: "1px solid var(--accent-ink)" },
          { top: "-1px", right: "-1px", borderTop: "1px solid var(--accent-ink)", borderRight: "1px solid var(--accent-ink)" },
          { bottom: "-1px", left: "-1px", borderBottom: "1px solid var(--accent-ink)", borderLeft: "1px solid var(--accent-ink)" },
          { bottom: "-1px", right: "-1px", borderBottom: "1px solid var(--accent-ink)", borderRight: "1px solid var(--accent-ink)" },
        ].map((corner, index) => (
          <span
            key={index}
            style={{ position: "absolute", width: "2.2em", height: "2.2em", ...corner }}
          />
        ))}
      </div>

      {/* Globe */}
      <div
        style={{
          position: "absolute",
          left: "5em",
          top: "4em",
          width: `${RADIUS * 2}em`,
          height: `${RADIUS * 2}em`,
          transformStyle: "preserve-3d",
          transform: "translate3d(calc(var(--mx) * -2em), calc(var(--my) * -2em), 0)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            transformStyle: "preserve-3d",
            animation: "sceneSpin 54s linear infinite",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: "4%",
              borderRadius: "999px",
              background:
                "radial-gradient(circle at 34% 28%, var(--scene-face), transparent 64%)",
            }}
          />

          {MERIDIANS.map((angle, index) => (
            <div
              key={angle}
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "999px",
                border: "1px solid var(--scene-line)",
                transform: `rotateY(${angle}deg)`,
                opacity: index % 2 === 0 ? 0.75 : 0.42,
              }}
            />
          ))}

          {LATITUDES.map((latitude) => (
            <div
              key={latitude.lat}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: `${latitude.diameter}em`,
                height: `${latitude.diameter}em`,
                marginLeft: `${-latitude.diameter / 2}em`,
                marginTop: `${-latitude.diameter / 2}em`,
                borderRadius: "999px",
                border: "1px solid var(--scene-line-soft)",
                transform: `rotateX(90deg) translateZ(${-latitude.offset}em)`,
              }}
            />
          ))}

          {MARKERS.map((marker) => (
            <div
              key={marker.index}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: "1.1em",
                height: "1.1em",
                margin: "-0.55em",
                transform: `translate3d(${marker.x}em, ${marker.y}em, ${marker.z}em)`,
                transformStyle: "preserve-3d",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  inset: "-180%",
                  borderRadius: "999px",
                  background:
                    "radial-gradient(circle, var(--scene-glow), transparent 70%)",
                  border: "1px solid var(--scene-line)",
                  animation: "sceneBreathe 7.5s ease-in-out infinite",
                  animationDelay: marker.delay,
                }}
              />
              <span
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "999px",
                  background: "var(--accent-ink)",
                  boxShadow: "0 0 1.4em var(--scene-glow)",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* University index plate */}
      <div
        className="scene-layer scene-detail"
        style={{
          left: "56em",
          top: "4.5em",
          width: "31em",
          transform:
            "translateZ(18em) translate3d(calc(var(--mx) * -2.4em), calc(var(--my) * -1.6em), 0)",
        }}
      >
        <div className="scene-bob" style={{ animationDelay: "-2.6s" }}>
          <div style={PLATE}>
            <p
              className="font-mono"
              style={{
                fontSize: "1.55em",
                letterSpacing: "0.16em",
                color: "var(--accent-ink)",
              }}
            >
              UNIVERSITY INDEX
            </p>
            <div style={{ marginTop: "1em", display: "grid", gap: "0.75em" }}>
              {INDEX_ROWS.map((width, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.7em",
                    borderBottom:
                      index === INDEX_ROWS.length - 1
                        ? "none"
                        : "1px solid var(--scene-line-soft)",
                    paddingBottom: "0.65em",
                  }}
                >
                  <span
                    style={{
                      width: "0.5em",
                      height: "0.5em",
                      borderRadius: "999px",
                      border: "1px solid var(--accent-ink)",
                      opacity: 0.8,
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

      {/* Location layer plate with an abstract map and route */}
      <div
        className="scene-layer scene-detail"
        style={{
          left: "54em",
          top: "34em",
          width: "33em",
          transform:
            "translateZ(10em) translate3d(calc(var(--mx) * -1.4em), calc(var(--my) * -1.8em), 0)",
        }}
      >
        <div className="scene-bob" style={{ animationDelay: "-6.2s" }}>
          <div style={PLATE}>
            <p
              className="font-mono"
              style={{
                fontSize: "1.55em",
                letterSpacing: "0.16em",
                color: "var(--fg-subtle)",
              }}
            >
              LOCATION LAYER
            </p>
            <svg
              aria-hidden="true"
              viewBox="0 0 100 40"
              style={{ marginTop: "0.9em", width: "100%", height: "7.5em" }}
            >
              <g fill="var(--scene-face)" stroke="var(--scene-line-soft)" strokeWidth="0.4">
                <rect x="3" y="5" width="18" height="11" />
                <rect x="26" y="2" width="12" height="8" />
                <rect x="43" y="7" width="21" height="12" />
                <rect x="70" y="3" width="15" height="10" />
                <rect x="12" y="22" width="16" height="12" />
                <rect x="35" y="24" width="24" height="10" />
                <rect x="66" y="20" width="22" height="14" />
              </g>
              <path
                d="M 8 34 L 30 30 L 47 18 L 74 26 L 93 10"
                fill="none"
                stroke="var(--accent-ink)"
                strokeWidth="0.5"
                strokeDasharray="2.5 2.5"
                opacity="0.7"
              />
              <circle cx="47" cy="18" r="1.4" fill="var(--accent-ink)" />
              <circle cx="93" cy="10" r="1.1" fill="none" stroke="var(--accent-ink)" strokeWidth="0.5" />
            </svg>
          </div>
        </div>
      </div>

      <div
        className="scene-detail"
        style={{
          position: "absolute",
          right: "4.6em",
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
          THE GLOBE
        </span>
      </div>

      <div
        className="scene-detail"
        style={{
          position: "absolute",
          left: "4.5em",
          bottom: "4.2em",
          borderLeft: "1px dashed var(--scene-line)",
          paddingLeft: "0.9em",
        }}
      >
        <span
          className="font-mono"
          style={{
            fontSize: "1.45em",
            letterSpacing: "0.14em",
            lineHeight: 1.7,
            color: "var(--fg-subtle)",
          }}
        >
          CONCEPTUAL — AI-ASSISTED MATCHING
          <br />
          PLANNED, NOT IMPLEMENTED
        </span>
      </div>
    </SceneStage>
  );
}
