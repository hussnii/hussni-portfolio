import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Pointer depth is an enhancement reserved for fine pointers. Touch devices and
 * visitors who asked for reduced motion get the composed, static plate.
 */
export function usePointerDepthEnabled() {
  const prefersReduced = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return finePointer && !prefersReduced;
}

/**
 * Off-screen plates stop their CSS animations instead of spending frames on
 * decoration nobody can see. Sets `data-paused` on the observed element.
 */
export function useInViewPause(ref, rootMargin = "120px") {
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        element.dataset.paused = entry.isIntersecting ? "false" : "true";
      },
      { rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, rootMargin]);
}
