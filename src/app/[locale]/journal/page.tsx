import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { EditorialPage } from "@/components/layout/editorial-page";
import { articles } from "@/lib/content/editorial";
import Link from "next/link";
export default async function Page({ params }: PageProps<"/[locale]/journal">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getTranslations({ locale, namespace: "sections" });
  return (
    <EditorialPage locale={locale} path={"/journal"} title={t("journal")}>
      <p>{t("demo")}</p>
      {articles.map((item) => (
        <Link key={item.slug} href={`/${locale}/journal/${item.slug}`}>
          {item.title[locale]}
        </Link>
      ))}
    </EditorialPage>
  );
}
