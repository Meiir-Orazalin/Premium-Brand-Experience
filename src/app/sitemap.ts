import type { MetadataRoute } from "next";
import { locales } from "@/i18n/locales";
import { siteContent } from "@/lib/content/repository";
import { localizedLinks } from "@/lib/seo";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { spaces, articles } = await siteContent(true);
  const paths = [
    "",
    "/about",
    "/menu",
    "/locations",
    "/journal",
    "/contact",
    ...spaces.map((x) => "/locations/" + x.slug),
    ...articles.map((x) => "/journal/" + x.slug),
  ];
  return paths.flatMap((path) => {
    const languages = localizedLinks(path);
    return locales.map((locale) => ({
      url: languages[locale],
      alternates: { languages },
    }));
  });
}
