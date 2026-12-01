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
    const photo = root.querySelector("[data-reveal]");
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
  media.add(
    "(min-width:721px) and (prefers-reduced-motion: no-preference)",
    () => {
      const photos = root.querySelectorAll("[data-step-photo]");
      root.querySelectorAll("[data-process-step]").forEach((step, i) => {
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
