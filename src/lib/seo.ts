import { locales, defaultLocale, type Locale } from "@/i18n/locales";
import { siteOrigin } from "./origin";
import type { Metadata } from "next";

export function localizedLinks(path: string) {
  const origin = siteOrigin(process.env.SITE_URL);
  return Object.fromEntries([
    ...locales.map((locale) => [locale, `${origin}/${locale}${path}`]),
    ["x-default", `${origin}/${defaultLocale}${path}`],
  ]);
}
export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  articleDate?: string,
): Metadata {
  const languages = localizedLinks(path),
    url = languages[locale];
  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      title,
      description,
      url,
      locale,
      siteName: "%M%",
      ...(articleDate
        ? { type: "article" as const, publishedTime: articleDate }
        : { type: "website" as const }),
    },
  };
}
