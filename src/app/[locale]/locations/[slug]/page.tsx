import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { EditorialPage } from "@/components/layout/editorial-page";
import { spaces } from "@/lib/content/editorial";
import { directions } from "@/features/locations/model";
import Image from "next/image";
export function generateStaticParams() {
  return spaces.map((i) => ({ slug: i.slug }));
}
export async function generateMetadata({
  params,
}: PageProps<"/[locale]/locations/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const branch = spaces.find((b) => b.slug === slug);
  if (!branch) notFound();
  return { title: `${branch.title[locale]} · %M%` };
}
export default async function Page({
  params,
}: PageProps<"/[locale]/locations/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getTranslations({ locale, namespace: "sections" });
  const item = spaces.find((i) => i.slug === slug);
  if (!item) notFound();
  const loc = await getTranslations({ locale, namespace: "location" });
  const route = directions(item);
  return (
    <EditorialPage
      locale={locale}
      path={`/locations/${slug}`}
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
      {item.demo && <small>{t("demo")}</small>}
      {item.address && <p>{item.address[locale]}</p>}
      {item.hours && (
        <p>
          {loc("hours")} · {item.hours[locale]}
        </p>
      )}
      {route && <a href={route}>{loc("directions")}</a>}
    </EditorialPage>
  );
}
