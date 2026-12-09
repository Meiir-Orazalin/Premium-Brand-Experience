import { pageMetadata } from "@/lib/seo";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { EditorialPage } from "@/components/layout/editorial-page";
import { siteContent, isDemo } from "@/lib/content/repository";
import { PortableText } from "@portabletext/react";
import { PhotoReturnLink } from "@/components/ui/photo-return-link";
import { displayDate } from "@/features/journal/model";
import styles from "@/features/journal/journal.module.scss";
export async function generateStaticParams() {
  const { articles } = await siteContent(true);
  return articles.map((i) => ({ slug: i.slug }));
}
export async function generateMetadata({
  params,
}: PageProps<"/[locale]/journal/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const { articles } = await siteContent();
  const post = articles.find((p) => p.slug === slug);
  if (!post) notFound();
  return pageMetadata(
    locale,
    `/journal/${slug}`,
    `${post.seo?.title[locale] ?? post.title[locale]} · %M%`,
    post.seo?.description[locale] ?? post.body[locale],
    post.date,
  );
}
export default async function Page({
  params,
}: PageProps<"/[locale]/journal/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getTranslations({ locale, namespace: "sections" });
  const j = await getTranslations({ locale, namespace: "journal" });
  const states = await getTranslations({ locale, namespace: "states" });
  const home = { href: `/${locale}`, label: states("home") };
  const { articles, postCategories } = await siteContent();
  const item = articles.find((i) => i.slug === slug);
  if (!item) notFound();
  return (
    <EditorialPage
      locale={locale}
      path={`/journal/${slug}`}
      title={item.title[locale]}
      photograph={{ src: item.image, sharedCover: true }}
      context={
        <>
          <div className={styles.articleReturn}>
            <PhotoReturnLink href={`/${locale}/journal`} alternative={home}>
              {t("journal")}
            </PhotoReturnLink>
          </div>
          {postCategories.find((c) => c.slug === item.category)?.title[locale]}{" "}
          · <time dateTime={item.date}>{displayDate(item.date, locale)}</time>
          {isDemo() && ` · ${j("demo")}`}
        </>
      }
      paper
    >
      <article className={styles.prose}>
        <p>{item.body[locale]}</p>
        <PortableText value={item.blocks[locale]} />
      </article>
      <PhotoReturnLink href={`/${locale}/journal`} alternative={home}>
        {j("back")}
      </PhotoReturnLink>
    </EditorialPage>
  );
}
