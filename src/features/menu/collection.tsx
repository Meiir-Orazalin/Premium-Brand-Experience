"use client";
import { useCategoryMotion } from "@/motion/use-category-motion";
import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/lib/content/editorial";
import type { Locale } from "@/i18n/locales";
import styles from "./collection.module.scss";
import { filterProducts, priceLabel, type Category } from "./catalog";
interface Labels {
  available: string;
  unavailable: string;
  emptyMenu: string;
  featured: string;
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
  catalog = false,
  categories,
}: {
  items: Product[];
  locale: Locale;
  labels: Labels;
  catalog?: boolean;
  categories: { slug: string; title: string }[];
}) {
  const [category, setCategory] = useState<Category>("all");
  const { grid, capture } = useCategoryMotion(category);
  const shown = filterProducts(items, category);
  const feature =
    catalog && category === "all"
      ? shown.find((item) => item.featured)
      : undefined;
  const ordered = feature
    ? [feature, ...shown.filter((item) => item !== feature)]
    : shown;
  const Heading = catalog ? "h2" : "h3";
  return (
    <div>
      <div
        data-catalog={catalog || undefined}
        className={styles.filters}
        role="group"
        aria-label={labels.categories}
      >
        {[{ slug: "all", title: labels.all }, ...categories].map(
          ({ slug: k, title }) => (
            <button
              key={k}
              type="button"
              aria-pressed={category === k}
              onClick={() => {
                if (k !== category) {
                  capture();
                  setCategory(k);
                }
              }}
            >
              {title}
            </button>
          ),
        )}
      </div>
      {shown.length === 0 && <p role="status">{labels.emptyMenu}</p>}
      <div
        className={styles.grid}
        data-catalog-grid={catalog || undefined}
        ref={grid}
      >
        {ordered.map((p) => (
          <article
            key={p.slug}
            data-flip-id={p.slug}
            data-menu-feature={p === feature ? "" : undefined}
          >
            <Image
              src={p.image}
              alt=""
              width={700}
              height={467}
              sizes={
                p === feature
                  ? "(max-width:720px) 92vw, 59vw"
                  : "(max-width:720px) 92vw, 43vw"
              }
            />
            <div className={styles.productCopy}>
              {catalog && p.featured && <small>{labels.featured}</small>}
              <Heading>{p.title[locale]}</Heading>
              {p.priceKzt !== undefined && (
                <p className={styles.price}>{priceLabel(p.priceKzt, locale)}</p>
              )}
              <details>
                <summary aria-label={`${labels.details} · ${p.title[locale]}`}>
                  {labels.details}
                </summary>
                <p>{p.body[locale]}</p>
                {p.available !== undefined && (
                  <p>{p.available ? labels.available : labels.unavailable}</p>
                )}
              </details>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
