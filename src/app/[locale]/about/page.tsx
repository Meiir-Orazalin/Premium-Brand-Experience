import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { EditorialPage } from "@/components/layout/editorial-page";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { isLocale } from "@/i18n/locales";
import { repository } from "@/lib/content/repository";
import { translation } from "@/lib/content/story";
import styles from "./story.module.scss";
export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  if (!isLocale(locale)) notFound();
  const seo = await getTranslations({ locale, namespace: "seo" });
  return pageMetadata(locale, "/about", `${t("about")} · %M%`, seo("about"));
}
export default async function About({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const story = await repository().story();
  const title = translation(story.title, locale),
    body = translation(story.body, locale);
  const t = await getTranslations({ locale, namespace: "home" });
  const sections = await getTranslations({ locale, namespace: "sections" });
  return (
    <EditorialPage
      locale={locale}
      path="/about"
      title={title.text}
      titleLang={title.lang}
      context={sections("about")}
      intro={<p lang={body.lang}>{body.text}</p>}
      photograph={{
        src: "/media/hero-brand.webp",
        caption: t("illustration"),
      }}
    >
      <section className={styles.space}>
        <div className={styles.diptych}>
          <figure>
            <Image
              src="/media/brand-ritual.webp"
              alt=""
              width={896}
              height={1120}
              sizes="(max-width:720px) 88vw,24vw"
            />
            <figcaption>{t("illustration")}</figcaption>
          </figure>
          <figure>
            <Image
              src="/media/hero-space.webp"
              alt=""
              width={1536}
              height={1024}
              sizes="(max-width:720px) 88vw,32vw"
            />
            <figcaption>{t("illustration")}</figcaption>
          </figure>
        </div>
        <div>
          <h2>{sections("aboutSpace")}</h2>
          <p>{sections("aboutCopy")}</p>
          <div className={styles.links}>
            <Link href={`/${locale}/menu`}>{sections("menu")}</Link>
            <Link href={`/${locale}/locations`}>{sections("locations")}</Link>
          </div>
        </div>
      </section>
    </EditorialPage>
  );
}
