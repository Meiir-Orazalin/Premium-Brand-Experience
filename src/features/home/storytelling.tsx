import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/locales";
import { repository } from "@/lib/content/repository";
import { translation } from "@/lib/content/story";
import { siteContent, isDemo } from "@/lib/content/repository";
import { selectedRecords } from "@/lib/content/site";
import { StoryLink } from "@/features/journal/story-link";
import { Collection } from "@/features/menu/collection";
import { EditorialLink } from "@/components/ui/editorial-link";
import { StoryMotion } from "@/motion/story-motion";
import styles from "./storytelling.module.scss";
const coffeeSteps = [
  { key: "grind", src: "/media/beans.webp" },
  { key: "pour", src: "/media/hero-coffee.webp" },
  { key: "serve", src: "/media/coffee.webp" },
] as const;
const processSizes = "(max-width: 720px) 92vw, 48vw";

export async function Storytelling({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "sections" });
  const home = await getTranslations({ locale, namespace: "home" });
  const story = await repository().story(),
    title = translation(story.title, locale),
    body = translation(story.body, locale);
  const site = await siteContent();
  const products = selectedRecords(site.products, site.homepage.products),
    articles = selectedRecords(site.articles, site.homepage.posts),
    space = selectedRecords(site.spaces, site.homepage.spaces)[0];
  return (
    <div className={styles.chapters} id="chapters">
      <section
        className={styles.philosophy}
        data-brand-chapter
        aria-labelledby="brand-chapter-title"
      >
        <p className={styles.chapterLabel}>
          <span>{t("about")}</span>
        </p>
        <div className={styles.philosophyLayout}>
          <div className={styles.philosophyCopy} data-brand-copy>
            <h2 id="brand-chapter-title" lang={title.lang}>
              {title.text}
            </h2>
            <p lang={body.lang}>{body.text}</p>
            <EditorialLink href={`/${locale}/about`}>
              {t("readStory")}
            </EditorialLink>
          </div>
          <figure className={styles.philosophyPhoto} data-brand-frame>
            <Image
              data-brand-photo
              src="/media/brand-ritual.webp"
              alt=""
              width={896}
              height={1120}
              sizes="(max-width:720px) 92vw,45vw"
            />
            <figcaption>{home("illustration")}</figcaption>
          </figure>
        </div>
      </section>
      <section
        id="coffee-process"
        className={styles.process}
        data-process
        aria-labelledby="coffee-process-title"
      >
        <header className={styles.processHeading}>
          <h2 id="coffee-process-title">{t("art")}</h2>
          <p>{home("illustration")}</p>
        </header>
        <div
          className={styles.processPhoto}
          data-process-stage
          aria-hidden="true"
        >
          {coffeeSteps.map(({ key, src }, index) => (
            <Image
              data-step-photo={index}
              key={key}
              src={src}
              alt=""
              fill
              sizes={processSizes}
            />
          ))}
          <div className={styles.processRail}>
            <i data-process-progress />
          </div>
        </div>
        <ol className={styles.processText} role="list">
          {coffeeSteps.map(({ key, src }) => (
            <li data-process-step key={key}>
              <Image
                className={styles.processStill}
                src={src}
                alt=""
                width={1536}
                height={1024}
                sizes={processSizes}
              />
              <h3>{t(key)}</h3>
              <p>{t(key + "Copy")}</p>
              {key === "serve" && (
                <a className={styles.chapterLink} href="#signature-collection">
                  {t("signature")}
                </a>
              )}
            </li>
          ))}
        </ol>
      </section>
      <section
        id="signature-collection"
        className={styles.collection}
        data-editorial-gallery
      >
        <div className={styles.chapterHeading}>
          <h2>{t("signature")}</h2>
          {isDemo() && <p className={styles.label}>{t("demo")}</p>}
        </div>
        <Collection
          categories={site.productCategories.map((c) => ({
            slug: c.slug,
            title: c.title[locale],
          }))}
          items={products}
          locale={locale}
          labels={{
            available: t("available"),
            unavailable: t("unavailable"),
            emptyMenu: t("emptyMenu"),
            featured: t("featured"),
            all: t("all"),
            black: t("black"),
            milk: t("milk"),
            details: t("details"),
            categories: t("categories"),
          }}
        />
        <Link className={styles.chapterLink} href={`/${locale}/menu`}>
          {t("fullMenu")}
        </Link>
      </section>
      {space && (
        <section className={styles.spaces} data-editorial-gallery>
          <figure className={styles.spacePhoto}>
            <Image
              src={space.image}
              alt=""
              width={1536}
              height={1024}
              sizes="(max-width:720px) 100vw, 58vw"
            />
          </figure>
          <div>
            <p className={styles.label}>{t("locations")}</p>
            <h2>{space.title[locale]}</h2>
            <p>{space.body[locale]}</p>
            <Link
              className={styles.chapterLink}
              href={`/${locale}/locations/${space.slug}`}
            >
              {t("exploreSpace")}
            </Link>
          </div>
        </section>
      )}
      <section className={styles.journal}>
        <div className={styles.chapterHeading}>
          <h2>{t("journal")}</h2>
          <Link className={styles.chapterLink} href={`/${locale}/journal`}>
            {t("allStories")}
          </Link>
        </div>
        <div className={styles.journalGrid}>
          {articles.map((post) => (
            <article key={post.slug} data-photo-card>
              <StoryLink
                cardId={`home-journal-preview-${post.slug}`}
                href={`/${locale}/journal/${post.slug}`}
              >
                <figure>
                  <Image
                    id={`home-journal-preview-${post.slug}`}
                    src={post.image}
                    alt=""
                    width={750}
                    height={500}
                    sizes="(max-width:720px) 92vw, 45vw"
                  />
                </figure>
                <h3 data-photo-card-copy>{post.title[locale]}</h3>
              </StoryLink>
            </article>
          ))}
        </div>
      </section>
      <StoryMotion />
    </div>
  );
}
