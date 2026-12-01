"use client";
import Link from "next/link";
import { useRouteState } from "@/components/layout/route-state";
export default function Missing() {
  const t = useRouteState();
  return (
    <main className="state-page">
      <title>{`${t.missing} · %M%`}</title>
      <p>404</p>
      <h1>{t.missing}</h1>
      <Link href={`/${t.locale}`}>{t.home}</Link>
    </main>
  );
}
