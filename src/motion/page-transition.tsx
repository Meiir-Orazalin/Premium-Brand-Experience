"use client";

import { capturePhotoReturn, playRoutePhoto } from "./route-photo-transition";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

// The locale layout can remount during client navigation. Keep the last path
// for the lifetime of this document, including across locale changes.
let lastPathname: string | undefined;

export function PageTransition() {
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const capture = () =>
      capturePhotoReturn(lastPathname, location.pathname + location.search);
    window.addEventListener("popstate", capture, { capture: true });
    return () =>
      window.removeEventListener("popstate", capture, { capture: true });
  }, []);

  useLayoutEffect(() => {
    const previous = lastPathname;
    lastPathname = pathname;
    if (!previous || previous === pathname) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const routePhoto = playRoutePhoto(pathname + location.search);
    if (routePhoto) return routePhoto;
    if (preference.matches || !curtain.current?.animate) return;

    const duration = 720;
    const easing = "cubic-bezier(0.32, 0.68, 0.24, 1)";
    const animations = [
      curtain.current.animate(
        [
          { transform: "translateX(-105%)", opacity: 0 },
          { opacity: 0.54, offset: 0.18 },
          { transform: "translateX(105%)", opacity: 0 },
        ],
        { duration, easing },
      ),
    ];
    const content = document.querySelector("main");
    if (content?.animate) {
      animations.push(
        content.animate([{ opacity: 0.94 }, { opacity: 1 }], {
          duration,
          easing,
        }),
      );
    }
    const cancel = () => animations.forEach((animation) => animation.cancel());
    preference.addEventListener("change", cancel);
    return () => {
      cancel();
      preference.removeEventListener("change", cancel);
    };
  }, [pathname]);

  return <div ref={curtain} className="page-curtain" aria-hidden="true" />;
}
