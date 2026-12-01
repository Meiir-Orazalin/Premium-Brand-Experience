"use client";
import { useEffect, useRef } from "react";
import styles from "./hero.module.scss";

export function SceneVideo({
  mobile,
  desktop,
}: {
  mobile: string;
  desktop: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let visible = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      if (!el) return;
      if (!visible || document.hidden || reduced.matches) {
        el.pause();
        el.style.opacity = "0";
        return;
      }
      if (!el.hasAttribute("src"))
        el.src = window.matchMedia("(max-width: 720px)").matches
          ? mobile
          : desktop;
      void el.play().catch(() => {
        el.style.opacity = "0";
      });
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      el.pause();
    };
  }, [mobile, desktop]);
  return (
    <video
      ref={ref}
      muted
      playsInline
      loop
      preload="none"
      aria-hidden="true"
      className={styles.video}
      onPlaying={(e) => {
        e.currentTarget.style.opacity = "1";
      }}
      onError={(e) => {
        e.currentTarget.style.opacity = "0";
      }}
    />
  );
}
