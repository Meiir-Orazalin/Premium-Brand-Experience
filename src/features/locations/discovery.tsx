"use client";
import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/i18n/locales";
import { validPoint, type Branch } from "./model";
import {
  captureRoutePhoto,
  directoryView,
} from "@/motion/route-photo-transition";
import styles from "./discovery.module.scss";
const BranchMap = dynamic(() => import("./branch-map"), { ssr: false });
interface Labels {
  mapStrings: Record<string, string>;
  partial: string;
  search: string;
  open: string;
  close: string;
  failure: string;
  empty: string;
  map: string;
  show: string;
  demo: string;
  noPins: string;
}
export function Discovery({
  branches,
  locale,
  labels,
}: {
  branches: Omit<Branch, "details" | "hours">[];
  locale: Locale;
  labels: Labels;
}) {
  const [initial] = useState(() => directoryView(`/${locale}/locations`));
  const [query, search] = useState(initial?.query ?? ""),
    [open, toggle] = useState(initial?.open ?? false),
    [selected, select] = useState(initial?.selected ?? "");
  const filtered = useMemo(
    () =>
      branches.filter((b) =>
        [b.title[locale], b.address?.[locale]]
          .join(" ")
          .toLocaleLowerCase(locale)
          .includes(query.trim().toLocaleLowerCase(locale)),
      ),
    [branches, locale, query],
  );
  const pins = useMemo(
    () =>
      filtered.flatMap((b) =>
        !b.demo && validPoint(b.coordinates)
          ? [{ slug: b.slug, label: b.title[locale], point: b.coordinates }]
          : [],
      ),
    [filtered, locale],
  );
  return (
    <div className={styles.discovery}>
      <div className={styles.toolbar}>
        <label>
          {labels.search}
          <input
            type="search"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => toggle((v) => !v)}
        >
          {open ? labels.close : labels.open}
        </button>
      </div>
      <div className={styles.columns} data-map-open={open}>
        <div>
          <ul>
            {filtered.map((b) => (
              <li
                data-photo-card
                key={b.slug}
                data-selected={selected === b.slug}
              >
                <figure className={styles.frame}>
                  <Image
                    id={`branch-preview-${b.slug}`}
                    src={b.image}
                    alt=""
                    width={640}
                    height={427}
                    sizes="(max-width:720px) 90vw, 45vw"
                  />
                </figure>
                <div data-photo-card-copy>
                  {b.demo && <small>{labels.demo}</small>}
                  <h2>
                    <Link
                      data-photo-link
                      className={styles.branchLink}
                      href={`/${locale}/locations/${b.slug}`}
                      onNavigate={() =>
                        captureRoutePhoto(
                          `/${locale}/locations/${b.slug}`,
                          `branch-preview-${b.slug}`,
                          { query, open, selected },
                        )
                      }
                    >
                      {b.title[locale]}
                    </Link>
                  </h2>
                  {b.address && <p>{b.address[locale]}</p>}
                  <p>{b.body[locale]}</p>
                  {pins.some((p) => p.slug === b.slug) && (
                    <button
                      type="button"
                      aria-pressed={selected === b.slug}
                      onClick={() => {
                        select(b.slug);
                        toggle(true);
                      }}
                    >
                      {labels.show}
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
          {!filtered.length && <p role="status">{labels.empty}</p>}
        </div>
        {open && (
          <aside>
            {!pins.length && <p>{labels.noPins}</p>}
            <BranchMap
              mapStrings={labels.mapStrings}
              partial={labels.partial}
              pins={pins}
              selected={selected}
              onSelect={select}
              failure={labels.failure}
              label={labels.map}
            />
          </aside>
        )}
      </div>
    </div>
  );
}
