"use client";
import { useEffect } from "react";
export function StoryMotion() {
  useEffect(() => {
    const el = document.getElementById("chapters");
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false,
      cleanup: (() => void) | undefined;
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        try {
          const [{ gsap }, { ScrollTrigger }] = await Promise.all([
            import("gsap"),
            import("gsap/ScrollTrigger"),
          ]);
          if (disposed) return;
          gsap.registerPlugin(ScrollTrigger);
          const mm = gsap.matchMedia();
          mm.add("(prefers-reduced-motion: no-preference)", () => {
            el.querySelectorAll("h2").forEach((h) =>
              gsap.from(h, {
                y: 22,
                opacity: 0.65,
                duration: 0.8,
                ease: "power2.out",
                scrollTrigger: { trigger: h, start: "top 93%", once: true },
              }),
            );
          });
          mm.add("(prefers-reduced-motion: no-preference)", () => {
            const photo = el.querySelector("[data-reveal]");
            if (photo)
              gsap.from(photo, {
                clipPath: "inset(3% 6% 3% 0)",
                scale: 0.98,
                scrollTrigger: {
                  trigger: photo,
                  start: "top 90%",
                  end: "center 50%",
                  scrub: true,
                },
              });
            const footer =
              el
                .closest("main")
                ?.nextElementSibling?.querySelector("footer>a") ??
              document.querySelector("footer>a");
            if (footer)
              gsap.from(footer, {
                y: 24,
                scrollTrigger: {
                  trigger: footer,
                  start: "top bottom",
                  end: "bottom bottom",
                  scrub: true,
                },
              });
          });
          mm.add(
            "(min-width:721px) and (prefers-reduced-motion: no-preference)",
            () => {
              const photos = el.querySelectorAll("[data-step-photo]");
              el.querySelectorAll("[data-process-step]").forEach((step, i) => {
                if (i > 0 && photos[i])
                  gsap.to(photos[i], {
                    opacity: 1,
                    ease: "none",
                    scrollTrigger: {
                      trigger: step,
                      start: "top 74%",
                      end: "top 47%",
                      scrub: true,
                    },
                  });
              });
            },
          );
          cleanup = () => mm.revert();
        } catch {
          /* Server-rendered sections remain readable if optional motion fails. */
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => {
      disposed = true;
      observer.disconnect();
      cleanup?.();
    };
  }, []);
  return null;
}
