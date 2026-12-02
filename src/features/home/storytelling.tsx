import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/locales";
import { repository } from "@/lib/content/repository";
import { translation } from "@/lib/content/story";
import { siteContent, isDemo } from "@/lib/content/repository";
import { selectedRecords } from "@/lib/content/site";
import { Collection } from "@/features/menu/collection";
import { StoryMotion } from "@/motion/story-motion";
import styles from "./storytelling.module.scss";
export async function Storytelling({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "sections" });
  const story = await repository().story(),
    title = translation(story.title, locale),
    body = translation(story.body, locale);
  const site = await siteContent();
  const products = selectedRecords(site.products, site.homepage.products),
    articles = selectedRecords(site.articles, site.homepage.posts),
    space = selectedRecords(site.spaces, site.homepage.spaces)[0];
  return (
    <div className={styles.chapters} id="chapters">
      <section className={styles.philosophy}>
        <div className={styles.philosophyPhoto}>
          <p className={styles.label}>{t("about")}</p>
          <Image
            data-reveal=""
            src="/media/beans.webp"
            alt=""
            width={760}
            height={507}
            sizes="(max-width:720px) 90vw,34vw"
          />
        </div>
        <div>
          <h2 lang={title.lang}>{title.text}</h2>
          <p lang={body.lang}>{body.text}</p>
          <Link href={`/${locale}/about`}>{t("readStory")}</Link>
        </div>
      </section>
      <section className={styles.collection}>
        {isDemo() && <p className={styles.label}>{t("demo")}</p>}
        <h2>{t("signature")}</h2>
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
        <Link href={`/${locale}/menu`}>{t("fullMenu")}</Link>
      </section>
      <section
        className={styles.process}
        data-process
        aria-labelledby="coffee-process-title"
      >
        <div
          className={styles.processPhoto}
          data-process-stage
          aria-hidden="true"
        >
          {[
            "/media/beans.webp",
            "/media/espresso-study.webp",
            "/media/coffee.webp",
          ].map((src, i) => (
            <Image
              data-step-photo={i}
              key={src}
              src={src}
              alt=""
              fill
              sizes="(max-width:720px) 100vw, 52vw"
            />
          ))}
          <div className={styles.processRail}>
            <i data-process-progress />
          </div>
        </div>
        <div className={styles.processText}>
          <h2 id="coffee-process-title">{t("art")}</h2>
          {["grind", "pour", "serve"].map((k) => (
            <div data-process-step="" key={k}>
              <h3>{t(k)}</h3>
              <p>{t(k + "Copy")}</p>
            </div>
          ))}
        </div>
      </section>
      {space && (
        <section className={styles.spaces} data-editorial-gallery>
          <Image
            src={space.image}
            alt=""
            width={1536}
            height={1024}
            sizes="(max-width:720px) 100vw, 58vw"
          />
          <div>
            <p className={styles.label}>{t("locations")}</p>
            <h2>{space.title[locale]}</h2>
            <p>{space.body[locale]}</p>
            <Link href={`/${locale}/locations/${space.slug}`}>
              {t("exploreSpace")}
            </Link>
          </div>
        </section>
      )}
      <section className={styles.journal} data-editorial-gallery>
        <h2>{t("journal")}</h2>
        <div>
          {articles.map((post) => (
            <Link key={post.slug} href={`/${locale}/journal/${post.slug}`}>
              <Image
                src={post.image}
                alt=""
                width={750}
                height={500}
                sizes="(max-width:720px) 92vw, 45vw"
              />
              <h3>{post.title[locale]}</h3>
            </Link>
          ))}
        </div>
        <Link href={`/${locale}/journal`}>{t("allStories")}</Link>
      </section>
      <StoryMotion />
    </div>
  );
}
