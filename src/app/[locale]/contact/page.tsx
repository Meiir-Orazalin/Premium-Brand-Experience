import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { EditorialPage } from "@/components/layout/editorial-page";
import Link from "next/link";
import Image from "next/image";
export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sections" });
  return { title: `${t("contact")} · %M%` };
}
export default async function Page({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getTranslations({ locale, namespace: "sections" });
  return (
    <EditorialPage locale={locale} path={"/contact"} title={t("contact")}>
      <p>{t("contactEmpty")}</p>
      <Link href={`/${locale}/locations`}>{t("locations")}</Link>
      <Image
        src="/media/space.webp"
        alt=""
        width={1536}
        height={1024}
        sizes="92vw"
        className="mt-12"
      />
    </EditorialPage>
  );
}
