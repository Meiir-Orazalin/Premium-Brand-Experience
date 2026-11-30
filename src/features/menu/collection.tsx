"use client";
import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/lib/content/editorial";
import type { Locale } from "@/i18n/locales";
import styles from "./collection.module.scss";
interface Labels {
  all: string;
  black: string;
  milk: string;
  details: string;
  categories: string;
}
export function Collection({
  items,
  locale,
  labels,
}: {
  items: Product[];
  locale: Locale;
  labels: Labels;
}) {
  const [category, setCategory] = useState("all");
  const shown = items.filter(
    (p) => category === "all" || p.category === category,
  );
  return (
    <div>
      <div
        className={styles.filters}
        role="group"
        aria-label={labels.categories}
      >
        {(["all", "black", "milk"] as const).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={category === k}
            onClick={() => setCategory(k)}
          >
            {labels[k]}
          </button>
        ))}
      </div>
      <div className={styles.grid}>
        {shown.map((p) => (
          <article key={p.slug}>
            <Image
              src={p.image}
              alt=""
              width={700}
              height={467}
              sizes="(max-width:640px) 92vw, 43vw"
            />
            <h3>{p.title[locale]}</h3>
            <details>
              <summary>{labels.details}</summary>
              <p>{p.body[locale]}</p>
            </details>
          </article>
        ))}
      </div>
    </div>
  );
}
