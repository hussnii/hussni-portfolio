import { useEffect, useRef } from "react";
import { useTheme } from "../../context/ThemeContext";

function createStars(width, height) {
  const area = width * height;
  const count = Math.min(190, Math.max(85, Math.floor(area / 9500)));
  const stars = [];

  for (let i = 0; i < count; i += 1) {
    const depth = 0.2 + Math.random() * 0.85;
    const isGlow = Math.random() < 0.085;
    const angle = Math.random() * Math.PI * 2;
    const speed = (0.04 + Math.random() * 0.14) * depth;

    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: isGlow ? 1.4 + Math.random() * 1.1 : 0.45 + Math.random() * 1.25 * depth,
      depth,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      baseAlpha: isGlow ? 0.65 + Math.random() * 0.3 : 0.2 + Math.random() * 0.65,
      twinkleSpeed: 0.008 + Math.random() * 0.022,
      twinklePhase: Math.random() * Math.PI * 2,
      isGlow,
      iceTint: isGlow && Math.random() < 0.45,
    });
  }

  return stars;
}

export default function StarfieldCanvas() {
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

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars = createStars(width, height);

    let mouseTargetX = 0;
    let mouseTargetY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let scrollY = window.scrollY || 0;
    let frameId = null;
    let tick = 0;
    let isHidden = document.hidden;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = createStars(width, height);
      if (reduceMotion) renderFrame(false);
    };

    const handleMouseMove = (event) => {
      if (reduceMotion) return;
      mouseTargetX = (event.clientX / width - 0.5) * 26;
      mouseTargetY = (event.clientY / height - 0.5) * 26;
    };

    const handleScroll = () => {
      scrollY = window.scrollY || 0;
      if (reduceMotion) renderFrame(false);
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden && !reduceMotion && frameId === null) {
        frameId = window.requestAnimationFrame(loop);
      }
    };

    const handleMotionChange = (event) => {
      reduceMotion = event.matches;
      if (reduceMotion && frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
        renderFrame(false);
      } else if (!reduceMotion && frameId === null) {
        frameId = window.requestAnimationFrame(loop);
      }
    };

    function renderFrame(animate) {
      const isDark = themeRef.current === "dark";
      ctx.clearRect(0, 0, width, height);

      if (animate) {
        tick += 1;
        mouseX += (mouseTargetX - mouseX) * 0.045;
        mouseY += (mouseTargetY - mouseY) * 0.045;
      }

      for (let i = 0; i < stars.length; i += 1) {
        const star = stars[i];

        if (animate) {
          star.x += star.vx;
          star.y += star.vy;

          if (star.x < -12) star.x = width + 12;
          else if (star.x > width + 12) star.x = -12;
          if (star.y < -12) star.y = height + 12;
          else if (star.y > height + 12) star.y = -12;
        }

        const parallaxX = ((star.x - mouseX * star.depth) % width + width) % width;
        const parallaxY =
          ((star.y - scrollY * star.depth * 0.09 - mouseY * star.depth) % height + height) %
          height;

        const twinkle = animate
          ? 0.65 + 0.35 * Math.sin(tick * star.twinkleSpeed + star.twinklePhase)
          : 0.85;
        const alpha = Math.min(1, star.baseAlpha * twinkle);

        if (star.isGlow) {
          const glowRadius = star.radius * 5.2;
          const gradient = ctx.createRadialGradient(
            parallaxX,
            parallaxY,
            0,
            parallaxX,
            parallaxY,
            glowRadius,
          );
          if (isDark) {
            const rgb = star.iceTint ? "165, 243, 252" : "255, 255, 255";
            gradient.addColorStop(0, `rgba(${rgb}, ${alpha * 0.95})`);
            gradient.addColorStop(0.35, `rgba(${rgb}, ${alpha * 0.28})`);
            gradient.addColorStop(1, `rgba(${rgb}, 0)`);
          } else {
            const rgb = star.iceTint ? "14, 116, 144" : "75, 85, 99";
            gradient.addColorStop(0, `rgba(${rgb}, ${alpha * 0.36})`);
            gradient.addColorStop(0.4, `rgba(${rgb}, ${alpha * 0.1})`);
            gradient.addColorStop(1, `rgba(${rgb}, 0)`);
          }
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(parallaxX, parallaxY, glowRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        if (isDark) {
          ctx.fillStyle = star.iceTint
            ? `rgba(165, 243, 252, ${alpha})`
            : `rgba(255, 255, 255, ${alpha})`;
        } else {
          ctx.fillStyle = star.iceTint
            ? `rgba(14, 116, 144, ${alpha * 0.32})`
            : `rgba(55, 65, 81, ${alpha * 0.32})`;
        }

        ctx.beginPath();
        ctx.arc(parallaxX, parallaxY, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop() {
      if (!isHidden && !reduceMotion) {
        renderFrame(true);
        frameId = window.requestAnimationFrame(loop);
      } else {
        frameId = null;
      }
    }

    resize();
    if (reduceMotion) {
      renderFrame(false);
    } else {
      frameId = window.requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibility);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
