import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { EditorialPage } from "@/components/layout/editorial-page";
import { articles } from "@/lib/content/editorial";
import Image from "next/image";
export function generateStaticParams() {
  return articles.map((i) => ({ slug: i.slug }));
}
export default async function Page({
  params,
}: PageProps<"/[locale]/journal/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getTranslations({ locale, namespace: "sections" });
  const item = articles.find((i) => i.slug === slug);
  if (!item) notFound();
  return (
    <EditorialPage
      locale={locale}
      path={`/journal/${slug}`}
      title={item.title[locale]}
    >
      <Image
        src={item.image}
        width={1536}
        height={1024}
        priority
        sizes="92vw"
        alt=""
      />
      <p>{item.body[locale]}</p>
      <small>{t("demo")}</small>
    </EditorialPage>
  );
}
