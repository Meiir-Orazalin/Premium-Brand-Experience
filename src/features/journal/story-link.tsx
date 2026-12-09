"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { captureRoutePhoto } from "@/motion/route-photo-transition";

export function StoryLink({
  href,
  cardId,
  children,
}: {
  href: string;
  cardId: string;
  children: ReactNode;
}) {
  return (
    <Link
      data-photo-link
      href={href}
      onNavigate={() => captureRoutePhoto(href, cardId)}
    >
      {children}
    </Link>
  );
}
