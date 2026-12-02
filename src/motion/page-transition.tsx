"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

// The locale layout can remount during client navigation. Keep the last path
// for the lifetime of this document, including across locale changes.
let lastPathname: string | undefined;

export function PageTransition() {
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const previous = lastPathname;
    lastPathname = pathname;
    if (!previous || previous === pathname) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !curtain.current?.animate) return;

    const animation = curtain.current.animate(
      [
        { transform: "translateY(0)", opacity: 0.82 },
        { transform: "translateY(-104%)", opacity: 0.95 },
      ],
      { duration: 720, easing: "cubic-bezier(0.65, 0, 0.24, 1)" },
    );
    const cancel = () => animation.cancel();
    preference.addEventListener("change", cancel);
    return () => {
      cancel();
      preference.removeEventListener("change", cancel);
    };
  }, [pathname]);

  return <div ref={curtain} className="page-curtain" aria-hidden="true" />;
}
