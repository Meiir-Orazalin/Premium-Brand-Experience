"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import styles from "./branch-detail.module.scss";
import { captureBranchReturn } from "@/motion/branch-photo-transition";

export function BranchBackLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      className={styles.returnLink}
      href={href}
      scroll={false}
      onNavigate={() => captureBranchReturn(location.pathname, href, true)}
    >
      <span aria-hidden="true">←</span>
      {children}
    </Link>
  );
}
