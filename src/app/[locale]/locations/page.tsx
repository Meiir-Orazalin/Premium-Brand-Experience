import { pageMetadata } from "@/lib/seo";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { EditorialPage } from "@/components/layout/editorial-page";
import { isDemo, siteContent } from "@/lib/content/repository";
import { Discovery } from "@/features/locations/discovery";
export async function generateMetadata({
  params,
}: PageProps<"/[locale]/locations">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sections" });
  if (!isLocale(locale)) notFound();
  const seo = await getTranslations({ locale, namespace: "seo" });
  return pageMetadata(
    locale,
    "/locations",
    `${t("locations")} · %M%`,
    seo("locations"),
  );
}
export default async function Page({
  params,
}: PageProps<"/[locale]/locations">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getTranslations({ locale, namespace: "sections" });
  const { spaces } = await siteContent();
  const loc = await getTranslations({ locale, namespace: "location" });
  const home = await getTranslations({ locale, namespace: "home" });
  return (
    <EditorialPage
      locale={locale}
      path="/locations"
      title={t("locations")}
      photograph={{
        src: "/media/hero-space.webp",
        caption: home("illustration"),
      }}
      context={isDemo() ? loc("demo") : undefined}
    >
      <Discovery
        branches={spaces.map(
          ({ slug, title, body, image, demo, address, coordinates }) => ({
            slug,
            title,
            body,
            image,
            demo,
            address,
            coordinates,
          }),
        )}
        locale={locale}
        labels={{
          mapStrings: {
            "Map.Title": loc("map"),
            "NavigationControl.ZoomIn": loc("zoomIn"),
            "NavigationControl.ZoomOut": loc("zoomOut"),
            "AttributionControl.ToggleAttribution": loc("credit"),
          },
          partial: loc("partial"),
          search: loc("search"),
          open: loc("open"),
          close: loc("close"),
          failure: loc("failure"),
          empty: loc("empty"),
          map: loc("map"),
          show: loc("show"),
          demo: loc("demo"),
          noPins: loc("noPins"),
        }}
      />
    </EditorialPage>
  );
}
