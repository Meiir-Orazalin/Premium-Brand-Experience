import type { Product } from "@/lib/content/editorial";
import type { Locale } from "@/i18n/locales";
export type Category = "all" | Product["category"];
export function filterProducts(items: Product[], category: Category) {
  return items.filter(
    (item) => category === "all" || item.category === category,
  );
}
export function priceLabel(value: number | undefined, locale: Locale) {
  if (value === undefined || !Number.isFinite(value) || value < 0)
    return undefined;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "KZT",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(value);
}
