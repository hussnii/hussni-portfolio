import { useEffect, useRef } from "react";
import { useInViewPause, usePointerDepthEnabled } from "../../../lib/sceneHooks";

/**
 * Shared 3D stage for every project scene.
 *
 * Sizes inside a scene are written in `em`, where 1em is 1% of the plate width
 * (`--u` is measured here). The same composition therefore holds together in a
 * 300px hover preview and in a full-width 16:9 case-study hero.
 *
 * Motion is layered: a CSS bob/drift for life, a pointer-driven tilt on the
 * plane, and depth offsets on individual layers. Every animated plate pauses
 * when scrolled out of view, and the pointer tilt is skipped for touch devices
 * and reduced-motion visitors.
 */
export default function SceneStage({ children }) {
  const stageRef = useRef(null);
  const pointerDepth = usePointerDepthEnabled();
  useInViewPause(stageRef);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const measure = () => {
      const width = stage.getBoundingClientRect().width;
      if (!width) return;
      stage.style.setProperty("--u", `${width / 100}px`);
      // Below ~380px the mono labels would drop under a legible size, so the
      // compact preview keeps only the geometry.
      stage.dataset.compact = width < 380 ? "true" : "false";
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !pointerDepth) return undefined;

    let frame = 0;
    let x = 0;
    let y = 0;

    const commit = () => {
      frame = 0;
      stage.style.setProperty("--mx", x.toFixed(4));
      stage.style.setProperty("--my", y.toFixed(4));
    };

    const handleMove = (event) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      if (!frame) frame = requestAnimationFrame(commit);
    };

    const handleLeave = () => {
      x = 0;
      y = 0;
      if (!frame) frame = requestAnimationFrame(commit);
    };

    stage.addEventListener("pointermove", handleMove, { passive: true });
    stage.addEventListener("pointerleave", handleLeave);

    return () => {
      cancelAnimationFrame(frame);
      stage.removeEventListener("pointermove", handleMove);
      stage.removeEventListener("pointerleave", handleLeave);
    };
  }, [pointerDepth]);

  return (
    <div ref={stageRef} aria-hidden="true" className="scene-stage">
      <div className="scene-viewport">
        <div className="scene-plane">{children}</div>
      </div>
    </div>
  );
}
