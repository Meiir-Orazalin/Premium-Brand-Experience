"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import styles from "./photo-return-link.module.scss";
import { usePathname } from "next/navigation";
import {
  capturePhotoReturn,
  photoListHref,
} from "@/motion/route-photo-transition";

// A link mounts on the detail route after the originating card records
// its listing. A fresh document starts with the ordinary list href.
const subscribe = () => () => {};

export function PhotoReturnLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const current = usePathname();
  const destination = useSyncExternalStore(
    subscribe,
    () => photoListHref(current, href),
    () => href,
  );
  return (
    <Link
      className={styles.returnLink}
      href={destination}
      scroll={false}
      onNavigate={() => capturePhotoReturn(current, destination, true)}
    >
      <span aria-hidden="true">←</span>
      {children}
    </Link>
  );
}
