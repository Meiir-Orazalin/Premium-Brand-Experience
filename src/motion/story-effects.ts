import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
export function mountStory(root: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const media = gsap.matchMedia(root);
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const splits: SplitText[] = [];
    root.querySelectorAll("h2").forEach((h) => {
      const split = SplitText.create(h, {
        type: "words",
        tag: "span",
        aria: "auto",
        mask: "words",
      });
      splits.push(split);
      gsap.from(split.words, {
        yPercent: 28,
        opacity: 0.66,
        stagger: 0.055,
        duration: 0.75,
        ease: "power2.out",
        scrollTrigger: { trigger: h, start: "top 93%", once: true },
      });
    });
    const chapter = root.querySelector("[data-brand-chapter]");
    const backdrop = document.querySelector("[data-home-backdrop]");
    const endShade = document.querySelector("[data-home-end-shade]");
    if (chapter && backdrop && endShade) {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: chapter,
            start: "top bottom",
            end: "top 20%",
            scrub: true,
          },
        })
        .to(backdrop, { yPercent: 15, opacity: 0.52, ease: "none" }, 0)
        .to(endShade, { opacity: 1, ease: "none" }, 0);
    }
    const brandFrame = root.querySelector("[data-brand-frame]");
    const brandPhoto = root.querySelector("[data-brand-photo]");
    const brandCopy = root.querySelector("[data-brand-copy]");
    if (brandFrame && brandPhoto && brandCopy) {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: brandFrame,
            start: "top 96%",
            end: "top 39%",
            scrub: true,
          },
        })
        .fromTo(
          brandFrame,
          { clipPath: "polygon(0 0, 100% 0, 100% 68%, 0 88%)" },
          { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", ease: "none" },
          0,
        )
        .from(brandPhoto, { scale: 1.11, yPercent: -4, ease: "none" }, 0);
      gsap.from(brandCopy, {
        y: 22,
        duration: 0.85,
        ease: "power2.out",
        scrollTrigger: { trigger: brandCopy, start: "top 88%", once: true },
      });
    }
    root.querySelectorAll("[data-editorial-gallery]").forEach((section) => {
      const photos = section.querySelectorAll("img");
      gsap.from(photos, {
        clipPath: "inset(2% 0 14% 0)",
        opacity: 0.8,
        y: 14,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 88%", once: true },
      });
    });
    const footer = document.querySelector("footer>a");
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
    const stage = root.querySelector<HTMLElement>("[data-process-stage]");
    if (stage) {
      const photos = stage.querySelectorAll("[data-step-photo]");
      const steps = root.querySelectorAll<HTMLElement>("[data-process-step]");
      const progress = stage.querySelector("[data-process-progress]");
      const chapter = stage.closest("[data-process]");
      stage.dataset.motion = "";
      if (progress && chapter) {
        gsap.to(progress, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: chapter,
            start: "top 66%",
            end: "bottom 82%",
            scrub: true,
          },
        });
      }
      steps.forEach((step, index) => {
        gsap.fromTo(
          step,
          { opacity: 0.72, y: 18 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: step,
              start: "top 91%",
              end: "top 70%",
              scrub: true,
            },
          },
        );
        if (index === 0 || !photos[index]) return;
        gsap
          .timeline({
            scrollTrigger: {
              trigger: step,
              start: "top 86%",
              end: "top 62%",
              scrub: true,
            },
          })
          .fromTo(
            photos[index],
            {
              opacity: 0,
              scale: 1.13,
              yPercent: 4,
              clipPath: "inset(13% 0 0)",
            },
            {
              opacity: 1,
              scale: 1,
              yPercent: 0,
              clipPath: "inset(0%)",
              ease: "none",
            },
          );
      });
    }
    const resize = new ResizeObserver(() => ScrollTrigger.refresh(true));
    resize.observe(root);
    return () => {
      resize.disconnect();
      if (stage) delete stage.dataset.motion;
      splits.forEach((split) => split.revert());
    };
  });
  media.add(
    "(min-width:721px) and (pointer:fine) and (prefers-reduced-motion: no-preference)",
    () => {
      const scroll = new Lenis({
        autoRaf: false,
        smoothWheel: true,
        duration: 0.8,
      });
      const tick = (seconds: number) => scroll.raf(seconds * 1000);
      const unsubscribe = scroll.on("scroll", () => ScrollTrigger.update());
      function updateTicker() {
        gsap.ticker.remove(tick);
        if (!document.hidden) gsap.ticker.add(tick);
      }
      updateTicker();
      document.addEventListener("visibilitychange", updateTicker);
      return () => {
        document.removeEventListener("visibilitychange", updateTicker);
        gsap.ticker.remove(tick);
        unsubscribe();
        scroll.destroy();
      };
    },
  );
  return () => media.revert();
}
