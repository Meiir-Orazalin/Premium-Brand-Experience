import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { EditorialPage } from "@/components/layout/editorial-page";
import { Collection } from "@/features/menu/collection";
import { products } from "@/lib/content/editorial";
export default async function Page({ params }: PageProps<"/[locale]/menu">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getTranslations({ locale, namespace: "sections" });
  return (
    <EditorialPage locale={locale} path={"/menu"} title={t("menu")}>
      <p>{t("demo")}</p>
      <Collection
        items={products}
        locale={locale}
        labels={{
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
