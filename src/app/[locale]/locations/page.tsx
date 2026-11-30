import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { EditorialPage } from "@/components/layout/editorial-page";
import { spaces } from "@/lib/content/editorial";
import Link from "next/link";
export default async function Page({
  params,
}: PageProps<"/[locale]/locations">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getTranslations({ locale, namespace: "sections" });
  return (
    <EditorialPage locale={locale} path={"/locations"} title={t("locations")}>
      <p>{t("demo")}</p>
      {spaces.map((item) => (
        <Link key={item.slug} href={`/${locale}/locations/${item.slug}`}>
          {item.title[locale]}
        </Link>
      ))}
    </EditorialPage>
  );
}
