"use client";
import { useEffect, useLayoutEffect, useRef } from "react";
import type { Flip } from "gsap/Flip";
export function useCategoryMotion(category: string) {
  const grid = useRef<HTMLDivElement>(null);
  const api = useRef<typeof Flip | null>(null),
    previous = useRef<ReturnType<typeof Flip.getState> | null>(null);
  useEffect(() => {
    const node = grid.current;
    if (!node) return;
    let disposed = false;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      try {
        const [{ gsap }, { Flip }] = await Promise.all([
          import("gsap"),
          import("gsap/Flip"),
        ]);
        if (!disposed) {
          gsap.registerPlugin(Flip);
          api.current = Flip;
        }
      } catch {
        /* Filtering works without motion. */
      }
    });
    observer.observe(node);
    return () => {
      disposed = true;
      observer.disconnect();
      api.current = null;
    };
  }, []);
  function capture() {
    if (
      api.current &&
      grid.current &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      previous.current = api.current.getState(grid.current.children);
  }
  useLayoutEffect(() => {
    if (!api.current || !previous.current || !grid.current) return;
    const entered: Animation[] = [];
    const motion = api.current.from(previous.current, {
      targets: Array.from(grid.current.children),
      duration: 0.35,
      ease: "power2.out",
      onEnter: (targets) => {
        targets.forEach((target) =>
          entered.push(
            target.animate([{ opacity: 0.6 }, { opacity: 1 }], {
              duration: 220,
            }),
          ),
        );
      },
    });
    previous.current = null;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    function finish() {
      motion.progress(1).kill();
      entered.forEach((a) => a.cancel());
    }
    function update() {
      if (preference.matches) finish();
    }
    preference.addEventListener("change", update);
    update();
    return () => {
      preference.removeEventListener("change", update);
      finish();
    };
  }, [category]);
  return { grid, capture };
}
