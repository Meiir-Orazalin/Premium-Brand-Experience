import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
export function mountStory(root: HTMLElement, coffeeMotionQuery: string) {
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
        .fromTo(
          backdrop,
          { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" },
          {
            clipPath: "polygon(0 0, 100% 0, 100% 54%, 0 92%)",
            yPercent: -3,
            opacity: 0.52,
            ease: "none",
          },
          0,
        )
        .to(endShade, { opacity: 0.62, ease: "none" }, 0);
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
          { clipPath: "polygon(0 0, 100% 0, 100% 57%, 0 81%)" },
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
    const resize = new ResizeObserver(() => ScrollTrigger.refresh(true));
    resize.observe(root);
    return () => {
      resize.disconnect();
      splits.forEach((split) => split.revert());
    };
  });
  media.add(coffeeMotionQuery, () => {
    const chapter = root.querySelector<HTMLElement>("[data-process]");
    const stage = chapter?.querySelector("[data-process-stage]");
    if (!chapter || !stage) return;

    const photos =
      stage.querySelectorAll<HTMLImageElement>("[data-step-photo]");
    const steps = chapter.querySelectorAll("[data-process-step]");
    const progress = stage.querySelector("[data-process-progress]");

    const preload = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        photos.forEach((photo) => {
          photo.loading = "eager";
        });
        preload.disconnect();
      },
      { rootMargin: "360px 0px" },
    );
    preload.observe(stage);
    if (progress) {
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
    photos.forEach((photo, index) => {
      if (index === 0 || !steps[index]) return;
      gsap
        .timeline({
          scrollTrigger: {
            trigger: steps[index],
            start: "top 88%",
            end: "top 61%",
            scrub: true,
          },
        })
        .fromTo(
          photo,
          {
            opacity: 0,
            scale: 1.1,
            clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
          },
          {
            opacity: 1,
            scale: 1.04,
            clipPath: "polygon(0 65%, 100% 22%, 100% 100%, 0 100%)",
            duration: 0.48,
            ease: "none",
          },
        )
        .to(photo, {
          scale: 1,
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          duration: 0.52,
          ease: "none",
        });
    });
    return () => preload.disconnect();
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
