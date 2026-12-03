import { pageMetadata } from "@/lib/seo";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { EditorialPage } from "@/components/layout/editorial-page";
import { siteContent } from "@/lib/content/repository";
import Link from "next/link";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sections" });
  if (!isLocale(locale)) notFound();
  const seo = await getTranslations({ locale, namespace: "seo" });
  return pageMetadata(
    locale,
    "/contact",
    `${t("contact")} · %M%`,
    seo("contact"),
  );
}
export default async function Page({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getTranslations({ locale, namespace: "sections" });
  const { settings } = await siteContent();
  const home = await getTranslations({ locale, namespace: "home" });
  return (
    <EditorialPage
      locale={locale}
      path="/contact"
      title={t("contact")}
      intro={
        !settings.phone && !settings.email && !settings.socials.length ? (
          <p>{t("contactEmpty")}</p>
        ) : undefined
      }
      photograph={{
        src: "/media/hero-space.webp",
        caption: home("illustration"),
      }}
    >
      {settings.email && (
        <a href={`mailto:${settings.email}`}>{settings.email}</a>
      )}
      {settings.phone && (
        <a href={`tel:${settings.phone.replace(/[^+0-9]/g, "")}`}>
          {settings.phone}
        </a>
      )}
      {settings.socials.map((link) => (
        <a key={link.url} href={link.url}>
          {link.title[locale]}
        </a>
      ))}
      <Link href={`/${locale}/locations`}>{t("locations")}</Link>
    </EditorialPage>
  );
}
