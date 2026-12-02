import { useEffect, useRef } from "react";
import { useTheme } from "../../context/ThemeContext";

/**
 * Smooth 3D domain-warped scalar noise using layered trigonometric harmonics.
 * Produces continuous organic ridges, saddles, and valleys without sharp discontinuities.
 */
function sampleField3D(x, y, z, t) {
  const w1 = Math.sin(x * 1.9 + t * 0.45) * Math.cos(y * 1.7 - t * 0.35);
  const w2 = Math.sin(y * 2.1 + z * 1.6 + t * 0.32) * Math.cos(z * 1.8 - x * 1.4);
  const warpX = x + 0.34 * w1;
  const warpY = y + 0.34 * w2;
  const warpZ = z + 0.28 * Math.sin((x + y) * 1.5 - t * 0.4);

  const octave1 =
    Math.sin(warpX * 2.4 + warpY * 1.3 + t * 0.38) *
    Math.cos(warpZ * 2.2 - warpX * 1.1 + t * 0.27);
  const octave2 =
    0.52 *
    Math.sin(warpY * 3.7 - warpZ * 2.8 - t * 0.52) *
    Math.cos(warpX * 3.1 + warpZ * 2.4);
  const octave3 =
    0.26 * Math.cos((warpX - warpY + warpZ) * 4.6 + t * 0.65);

  return octave1 + octave2 + octave3;
}

/**
 * Linear interpolation helper for Marching Squares edge intersections.
 */
function interp(v1, v2, level) {
  const denom = v2 - v1;
  if (Math.abs(denom) < 1e-6) return 0.5;
  return (level - v1) / denom;
}

export default function TopographicOrbCanvas({ scrollProgressRef }) {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;

    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let gridSize = width < 640 ? 48 : width < 1024 ? 60 : 70;
    let field = new Float32Array(gridSize * gridSize);
    let mask = new Float32Array(gridSize * gridSize);

    let mouseTargetX = 0;
    let mouseTargetY = 0;
    let mouseX = 0;
    let mouseY = 0;

    let isVisible = true;
    let isTabHidden = document.hidden;
    let rafId = null;
    let startTime = performance.now();
    let lastFrameTime = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nextGrid = width < 640 ? 48 : width < 1024 ? 60 : 70;
      if (nextGrid !== gridSize) {
        gridSize = nextGrid;
        field = new Float32Array(gridSize * gridSize);
        mask = new Float32Array(gridSize * gridSize);
      }

      if (reduceMotion) renderScene(0);
    };

    const handleMouseMove = (event) => {
      if (reduceMotion) return;
      mouseTargetX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouseTargetY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && !isTabHidden && !reduceMotion && rafId === null) {
          rafId = window.requestAnimationFrame(loop);
        }
      },
      { threshold: 0.01 },
    );
    observer.observe(canvas);

    const handleVisibility = () => {
      isTabHidden = document.hidden;
      if (!isTabHidden && isVisible && !reduceMotion && rafId === null) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const handleMotionChange = (event) => {
      reduceMotion = event.matches;
      if (reduceMotion && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
        renderScene(0);
      } else if (!reduceMotion && isVisible && !isTabHidden && rafId === null) {
        startTime = performance.now();
        rafId = window.requestAnimationFrame(loop);
      }
    };

    function renderScene(elapsedSeconds) {
      const isDark = themeRef.current === "dark";
      const scrollP = scrollProgressRef?.current ?? 0;

      ctx.clearRect(0, 0, width, height);

      // Smoothly damp mouse input
      mouseX += (mouseTargetX - mouseX) * 0.06;
      mouseY += (mouseTargetY - mouseY) * 0.06;

      // Scroll zoom choreography: expand orb toward viewer as visitor scrolls through 200vh hero
      const zoomScale = 1 + scrollP * 1.45;
      const fadeOut = Math.max(0, 1 - Math.max(0, scrollP - 0.68) / 0.32);
      if (fadeOut <= 0.01) return;

      const baseRadius = Math.min(width, height) * (width < 640 ? 0.34 : 0.295) * zoomScale;
      const centerX = width * 0.5 + mouseX * 18;
      const centerY = height * (width < 640 ? 0.46 : 0.5) + mouseY * 14;
      const domainSpan = baseRadius * 1.24;

      // 3D view rotation angles from continuous drift + mouse tilt + scroll twist
      const rotY = elapsedSeconds * 0.18 + mouseX * 0.42 + scrollP * 0.5;
      const rotX = Math.sin(elapsedSeconds * 0.14) * 0.18 + mouseY * 0.36;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const n = gridSize;
      const step = (domainSpan * 2) / (n - 1);
      const originX = centerX - domainSpan;
      const originY = centerY - domainSpan;

      ctx.save();
      ctx.globalAlpha = fadeOut;

      // Soft outer celestial aura behind the orb
      const auraRadius = baseRadius * 1.38;
      const auraGrad = ctx.createRadialGradient(
        centerX - baseRadius * 0.12,
        centerY - baseRadius * 0.12,
        baseRadius * 0.35,
        centerX,
        centerY,
        auraRadius,
      );
      if (isDark) {
        auraGrad.addColorStop(0, "rgba(165, 243, 252, 0.08)");
        auraGrad.addColorStop(0.55, "rgba(255, 255, 255, 0.04)");
        auraGrad.addColorStop(1, "rgba(5, 5, 5, 0)");
      } else {
        auraGrad.addColorStop(0, "rgba(165, 243, 252, 0.22)");
        auraGrad.addColorStop(0.55, "rgba(15, 23, 42, 0.05)");
        auraGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      }
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, auraRadius, 0, Math.PI * 2);
      ctx.fill();

      // Sample organic 3D surface displacement & elevation scalar field across grid
      for (let gy = 0; gy < n; gy += 1) {
        const ny = ((gy / (n - 1)) * 2 - 1) * 1.24;
        for (let gx = 0; gx < n; gx += 1) {
          const nx = ((gx / (n - 1)) * 2 - 1) * 1.24;
          const idx = gy * n + gx;
          const r2 = nx * nx + ny * ny;

          if (r2 > 1.54) {
            mask[idx] = -1;
            field[idx] = -9;
            continue;
          }

          const r = Math.sqrt(r2);
          const nz = Math.sqrt(Math.max(0.001, 1.48 - r2));

          // Rotate surface direction into 3D object space
          const rx = nx * cosY + nz * sinY;
          const rz1 = -nx * sinY + nz * cosY;
          const ry = ny * cosX - rz1 * sinX;
          const rz = ny * sinX + rz1 * cosX;

          const noiseVal = sampleField3D(rx * 1.05, ry * 1.05, rz * 1.05, elapsedSeconds);
          // Organic silhouette radius modulated by 3D noise
          const organicRadius = 0.96 + noiseVal * 0.11;
          const signedDist = organicRadius - r;
          mask[idx] = signedDist;

          if (signedDist > -0.06) {
            const domeZ = Math.sqrt(Math.max(0, organicRadius * organicRadius - r2));
            // Combine 3D spherical curvature and topographic elevation relief
            field[idx] = domeZ * 0.72 + noiseVal * 0.48;
          } else {
            field[idx] = -9;
          }
        }
      }

      // Draw shaded organic 3D body inside the boundary contour (level = 0 on mask)
      const bodyGrad = ctx.createRadialGradient(
        centerX - baseRadius * 0.28,
        centerY - baseRadius * 0.28,
        baseRadius * 0.08,
        centerX + baseRadius * 0.15,
        centerY + baseRadius * 0.15,
        baseRadius * 1.15,
      );
      if (isDark) {
        bodyGrad.addColorStop(0, "rgba(38, 44, 52, 0.72)");
        bodyGrad.addColorStop(0.55, "rgba(14, 16, 20, 0.88)");
        bodyGrad.addColorStop(1, "rgba(5, 5, 5, 0.94)");
      } else {
        bodyGrad.addColorStop(0, "rgba(255, 255, 255, 0.92)");
        bodyGrad.addColorStop(0.55, "rgba(235, 241, 246, 0.86)");
        bodyGrad.addColorStop(1, "rgba(212, 222, 232, 0.78)");
      }

      // Trace outer organic silhouette edge segments using Marching Squares on mask = 0
      const silhouetteSegments = [];
      for (let gy = 0; gy < n - 1; gy += 1) {
        const y0 = originY + gy * step;
        const y1 = y0 + step;
        const rowOffset = gy * n;
        const nextRowOffset = (gy + 1) * n;

        for (let gx = 0; gx < n - 1; gx += 1) {
          const v0 = mask[rowOffset + gx];
          const v1 = mask[rowOffset + gx + 1];
          const v2 = mask[nextRowOffset + gx + 1];
          const v3 = mask[nextRowOffset + gx];

          const caseIndex =
            (v0 >= 0 ? 8 : 0) | (v1 >= 0 ? 4 : 0) | (v2 >= 0 ? 2 : 0) | (v3 >= 0 ? 1 : 0);
          if (caseIndex === 0 || caseIndex === 15) continue;

          const x0 = originX + gx * step;
          const x1 = x0 + step;
          const pts = [];

          if ((v0 >= 0) !== (v1 >= 0)) pts.push([x0 + interp(v0, v1, 0) * step, y0]);
          if ((v1 >= 0) !== (v2 >= 0)) pts.push([x1, y0 + interp(v1, v2, 0) * step]);
          if ((v2 >= 0) !== (v3 >= 0)) pts.push([x0 + interp(v3, v2, 0) * step, y1]);
          if ((v3 >= 0) !== (v0 >= 0)) pts.push([x0, y0 + interp(v0, v3, 0) * step]);

          if (pts.length >= 2) {
            silhouetteSegments.push(pts[0][0], pts[0][1], pts[1][0], pts[1][1]);
            if (pts.length === 4) {
              silhouetteSegments.push(pts[2][0], pts[2][1], pts[3][0], pts[3][1]);
            }
          }
        }
      }

      // Trace exact organic boundary polygon so shaded body fill matches the glowing rim
      ctx.save();
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      const boundarySteps = 120;
      for (let i = 0; i <= boundarySteps; i += 1) {
        const theta = (i / boundarySteps) * Math.PI * 2;
        const bx = Math.cos(theta);
        const by = Math.sin(theta);
        const rx = bx * cosY;
        const rz1 = -bx * sinY;
        const ry = by * cosX - rz1 * sinX;
        const rz = by * sinX + rz1 * cosX;
        const edgeNoise = sampleField3D(rx * 1.05, ry * 1.05, rz * 1.05, elapsedSeconds);
        const rEdge = (0.96 + edgeNoise * 0.11) * baseRadius;
        const px = centerX + bx * rEdge;
        const py = centerY + by * rEdge;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Render topographic contour isolines via optimized Marching Squares
      const numLevels = 16;
      const minLevel = -0.32;
      const maxLevel = 0.98;
      const levelStep = (maxLevel - minLevel) / (numLevels - 1);

      const levelBuckets = Array.from({ length: numLevels }, () => []);

      for (let gy = 0; gy < n - 1; gy += 1) {
        const y0 = originY + gy * step;
        const y1 = y0 + step;
        const rowOffset = gy * n;
        const nextRowOffset = (gy + 1) * n;

        for (let gx = 0; gx < n - 1; gx += 1) {
          const m0 = mask[rowOffset + gx];
          const m1 = mask[rowOffset + gx + 1];
          const m2 = mask[nextRowOffset + gx + 1];
          const m3 = mask[nextRowOffset + gx];

          // Skip cells completely outside the organic orb boundary
          if (m0 <= 0 && m1 <= 0 && m2 <= 0 && m3 <= 0) continue;

          const f0 = field[rowOffset + gx];
          const f1 = field[rowOffset + gx + 1];
          const f2 = field[nextRowOffset + gx + 1];
          const f3 = field[nextRowOffset + gx];

          if (f0 < -5 || f1 < -5 || f2 < -5 || f3 < -5) continue;

          const cellMin = Math.min(f0, f1, f2, f3);
          const cellMax = Math.max(f0, f1, f2, f3);

          const startIdx = Math.max(0, Math.ceil((cellMin - minLevel) / levelStep));
          const endIdx = Math.min(numLevels - 1, Math.floor((cellMax - minLevel) / levelStep));
          if (startIdx > endIdx) continue;

          const x0 = originX + gx * step;
          const x1 = x0 + step;

          for (let li = startIdx; li <= endIdx; li += 1) {
            const level = minLevel + li * levelStep;
            const c =
              (f0 >= level ? 8 : 0) |
              (f1 >= level ? 4 : 0) |
              (f2 >= level ? 2 : 0) |
              (f3 >= level ? 1 : 0);
            if (c === 0 || c === 15) continue;

            const pts = [];
            if ((f0 >= level) !== (f1 >= level)) pts.push(x0 + interp(f0, f1, level) * step, y0);
            if ((f1 >= level) !== (f2 >= level)) pts.push(x1, y0 + interp(f1, f2, level) * step);
            if ((f2 >= level) !== (f3 >= level)) pts.push(x0 + interp(f3, f2, level) * step, y1);
            if ((f3 >= level) !== (f0 >= level)) pts.push(x0, y0 + interp(f0, f3, level) * step);

            const bucket = levelBuckets[li];
            if (pts.length >= 4) {
              bucket.push(pts[0], pts[1], pts[2], pts[3]);
            }
            if (pts.length === 8) {
              bucket.push(pts[4], pts[5], pts[6], pts[7]);
            }
          }
        }
      }

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Stroke each contour level in a single batched path
      for (let li = 0; li < numLevels; li += 1) {
        const segs = levelBuckets[li];
        if (segs.length === 0) continue;

        const ratio = li / (numLevels - 1);
        const isMajor = li % 3 === 0 || li === numLevels - 1;
        const isPeak = li >= numLevels - 3;

        if (isDark) {
          if (isPeak) {
            ctx.strokeStyle = `rgba(165, 243, 252, ${0.42 + ratio * 0.45})`;
            ctx.lineWidth = 1.45;
          } else if (isMajor) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.28 + ratio * 0.4})`;
            ctx.lineWidth = 1.15;
          } else {
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.11 + ratio * 0.22})`;
            ctx.lineWidth = 0.75;
          }
        } else if (isPeak) {
          ctx.strokeStyle = `rgba(14, 116, 144, ${0.42 + ratio * 0.4})`;
          ctx.lineWidth = 1.45;
        } else if (isMajor) {
          ctx.strokeStyle = `rgba(15, 23, 42, ${0.24 + ratio * 0.34})`;
          ctx.lineWidth = 1.1;
        } else {
          ctx.strokeStyle = `rgba(51, 65, 85, ${0.1 + ratio * 0.18})`;
          ctx.lineWidth = 0.75;
        }

        ctx.beginPath();
        for (let i = 0; i < segs.length; i += 4) {
          ctx.moveTo(segs[i], segs[i + 1]);
          ctx.lineTo(segs[i + 2], segs[i + 3]);
        }
        ctx.stroke();
      }

      // Crisp organic rim contour with subtle ice-blue atmospheric edge glow
      if (silhouetteSegments.length > 0) {
        ctx.save();
        ctx.shadowColor = isDark ? "rgba(165, 243, 252, 0.55)" : "rgba(14, 116, 144, 0.32)";
        ctx.shadowBlur = 16;
        ctx.strokeStyle = isDark ? "rgba(165, 243, 252, 0.52)" : "rgba(15, 23, 42, 0.36)";
        ctx.lineWidth = 1.35;
        ctx.beginPath();
        for (let i = 0; i < silhouetteSegments.length; i += 4) {
          ctx.moveTo(silhouetteSegments[i], silhouetteSegments[i + 1]);
          ctx.lineTo(silhouetteSegments[i + 2], silhouetteSegments[i + 3]);
        }
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
    }

    function loop(now) {
      if (isTabHidden || !isVisible || reduceMotion) {
        rafId = null;
        return;
      }

      // Soft 60fps cap to prevent excess GPU/CPU churn on high-refresh displays
      if (now - lastFrameTime >= 15) {
        lastFrameTime = now;
        const elapsed = (now - startTime) * 0.001;
        renderScene(elapsed);
      }

      rafId = window.requestAnimationFrame(loop);
    }

    resize();
    if (reduceMotion) {
      renderScene(0);
    } else {
      rafId = window.requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("visibilitychange", handleVisibility);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [scrollProgressRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
