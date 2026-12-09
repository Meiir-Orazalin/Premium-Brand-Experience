"use client";
import { useRouteState } from "@/components/layout/route-state";
export default function Loading() {
  const t = useRouteState();
  return (
    <main className="state-page" aria-busy="true" data-photo-list-loading>
      <p role="status">{t.loading}</p>
    </main>
  );
}
