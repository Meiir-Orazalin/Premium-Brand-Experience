"use client";
import { useEffect, useLayoutEffect, useRef } from "react";
const coffeeMotionQuery =
  "(min-height: 541px) and (prefers-reduced-motion: no-preference)";

export function StoryMotion() {
  const failed = useRef(false);
  useLayoutEffect(() => {
    const process = document.querySelector("[data-process]");
    if (!process) return;
    const preference = matchMedia(coffeeMotionQuery);
    // Reserve the motion layout before route restoration measures cards below it.
    const sync = () =>
      process.toggleAttribute(
        "data-motion",
        !failed.current && preference.matches,
      );
    sync();
    preference.addEventListener("change", sync);
    return () => {
      preference.removeEventListener("change", sync);
      process.removeAttribute("data-motion");
    };
  }, []);

  useEffect(() => {
    const root = document.getElementById("chapters");
    if (!root) return;
    let disposed = false,
      cleanup: (() => void) | undefined;
    let loading = false;
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting || loading || cleanup || preference.matches)
          return;
        loading = true;
        observer.disconnect();
        try {
          const { mountStory } = await import("./story-effects");
          if (!disposed && !preference.matches)
            cleanup = mountStory(root, coffeeMotionQuery);
        } catch {
          failed.current = true;
          root.querySelector("[data-process]")?.removeAttribute("data-motion");
        } finally {
          loading = false;
        }
      },
      { rootMargin: "0px 0px -2px 0px" },
    );
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      if (preference.matches) {
        observer.disconnect();
        cleanup?.();
        cleanup = undefined;
      } else if (root && !failed.current && !cleanup && !loading)
        observer.observe(root);
    }
    sync();
    preference.addEventListener("change", sync);
    return () => {
      disposed = true;
      observer.disconnect();
      preference.removeEventListener("change", sync);
      cleanup?.();
    };
  }, []);
  return null;
}
