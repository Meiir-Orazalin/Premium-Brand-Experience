"use client";
import Link from "next/link";
import { useRouteState } from "@/components/layout/route-state";
export default function RouteError({ retry }: { retry: () => void }) {
  const t = useRouteState();
  return (
    <main className="state-page">
      <h1>{t.error}</h1>
      <button type="button" onClick={retry}>
        {t.retry}
      </button>
      <Link href={`/${t.locale}`}>{t.home}</Link>
    </main>
  );
}
