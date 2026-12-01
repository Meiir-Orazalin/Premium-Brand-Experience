"use client";
import { useEffect } from "react";
export function StoryMotion() {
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
          if (!disposed && !preference.matches) cleanup = mountStory(root);
        } catch {
          /* The article remains readable when an optional asset fails. */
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
      } else if (root && !cleanup && !loading) observer.observe(root);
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
