import { pageMetadata } from "@/lib/seo";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { EditorialPage } from "@/components/layout/editorial-page";
import { Collection } from "@/features/menu/collection";
import { siteContent, isDemo } from "@/lib/content/repository";
export async function generateMetadata({
  params,
}: PageProps<"/[locale]/menu">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sections" });
  if (!isLocale(locale)) notFound();
  const seo = await getTranslations({ locale, namespace: "seo" });
  return pageMetadata(locale, "/menu", `${t("menu")} · %M%`, seo("menu"));
}
export default async function Page({ params }: PageProps<"/[locale]/menu">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getTranslations({ locale, namespace: "sections" });
  const { products, productCategories } = await siteContent();
  return (
    <EditorialPage locale={locale} path={"/menu"} title={t("menu")}>
      {isDemo() && <p>{t("demo")}</p>}
      <Collection
        categories={productCategories.map((c) => ({
          slug: c.slug,
          title: c.title[locale],
        }))}
        catalog
        items={products}
        locale={locale}
        labels={{
          available: t("available"),
          unavailable: t("unavailable"),
          emptyMenu: t("emptyMenu"),
          featured: t("featured"),
          all: t("all"),
          black: t("black"),
          milk: t("milk"),
          details: t("details"),
          categories: t("categories"),
        }}
      />
    </EditorialPage>
  );
}
