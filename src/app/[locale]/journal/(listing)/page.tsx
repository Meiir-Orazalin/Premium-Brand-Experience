import { pageMetadata } from "@/lib/seo";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { EditorialPage } from "@/components/layout/editorial-page";
import { siteContent, isDemo } from "@/lib/content/repository";
import { displayDate } from "@/features/journal/model";
import styles from "@/features/journal/journal.module.scss";
import Link from "next/link";
import { StoryLink } from "@/features/journal/story-link";
import Image from "next/image";
export async function generateMetadata({
  params,
}: PageProps<"/[locale]/journal">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sections" });
  if (!isLocale(locale)) notFound();
  const seo = await getTranslations({ locale, namespace: "seo" });
  return pageMetadata(
    locale,
    "/journal",
    `${t("journal")} · %M%`,
    seo("journal"),
  );
}
export default async function Journal({
  params,
  searchParams,
}: PageProps<"/[locale]/journal">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { category = "all" } = await searchParams;
  const t = await getTranslations({ locale, namespace: "sections" }),
    j = await getTranslations({ locale, namespace: "journal" });
  const { articles, postCategories } = await siteContent();
  const list = articles
    .filter((p) => category === "all" || p.category === category)
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) || b.date.localeCompare(a.date),
    );
  return (
    <EditorialPage
      locale={locale}
      path="/journal"
      title={t("journal")}
      context={isDemo() ? j("demo") : undefined}
      paper
    >
      <nav className={styles.filters} aria-label={t("categories")}>
        {["all", ...postCategories.map((c) => c.slug)].map((c) => (
          <Link
            key={c}
            href={
              c === "all"
                ? `/${locale}/journal`
                : `/${locale}/journal?category=${c}`
            }
            aria-current={category === c ? "page" : undefined}
            scroll={false}
          >
            {c === "all"
              ? t("all")
              : postCategories.find((cat) => cat.slug === c)?.title[locale]}
          </Link>
        ))}
      </nav>
      <div className={styles.stories}>
        {list.map((post) => (
          <article data-photo-card key={post.slug}>
            <StoryLink
              cardId={`journal-preview-${post.slug}`}
              href={`/${locale}/journal/${post.slug}`}
            >
              <figure className={styles.frame}>
                <Image
                  id={`journal-preview-${post.slug}`}
                  src={post.image}
                  alt=""
                  width={900}
                  height={600}
                  sizes="(max-width:720px) 92vw, 52vw"
                />
              </figure>
              <div data-photo-card-copy>
                <span className={styles.meta}>
                  {
                    postCategories.find((c) => c.slug === post.category)?.title[
                      locale
                    ]
                  }{" "}
                  ·{" "}
                  <time dateTime={post.date}>
                    {displayDate(post.date, locale)}
                  </time>
                </span>
                <h2>{post.title[locale]}</h2>
              </div>
            </StoryLink>
          </article>
        ))}
      </div>
      {!list.length && <p role="status">{j("empty")}</p>}
    </EditorialPage>
  );
}
