import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { Masthead } from "@/components/layout/masthead";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { isLocale } from "@/i18n/locales";
import { repository } from "@/lib/content/repository";
import { translation } from "@/lib/content/story";
import styles from "./story.module.scss";
import { SiteFooter } from "@/components/layout/site-footer";
import { EditorialLink } from "@/components/ui/editorial-link";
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
    <>
      <main className={styles.story}>
        <Masthead locale={locale} path="/about" />
        <article>
          <div>
            <h1 lang={title.lang}>{title.text}</h1>
            <p lang={body.lang}>{body.text}</p>
          </div>
          <figure>
            <Image
              src="/media/espresso-study.webp"
              alt={t("espressoAlt")}
              width={1536}
              height={1024}
              sizes="(max-width: 720px) 92vw, 48vw"
              priority
            />
            <figcaption>{t("illustration")}</figcaption>
          </figure>
        </article>
        <section className={styles.space}>
          <Image
            src="/media/space.webp"
            alt=""
            width={960}
            height={640}
            sizes="(max-width:720px) 92vw,50vw"
          />
          <div>
            <h2>{sections("aboutSpace")}</h2>
            <p>{sections("aboutCopy")}</p>
            <div className={styles.links}>
              <EditorialLink href={`/${locale}/menu`}>
                {sections("menu")}
              </EditorialLink>
              <EditorialLink href={`/${locale}/locations`}>
                {sections("locations")}
              </EditorialLink>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} path="/about" />
    </>
  );
}
