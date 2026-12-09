import type { ReactNode } from "react";
import Image from "next/image";
import { Masthead } from "./masthead";
import { SiteFooter } from "./site-footer";
import styles from "./editorial-page.module.scss";

export function EditorialPage({
  locale,
  path,
  title,
  titleLang,
  context,
  intro,
  photograph,
  photographDetails,
  paper = false,
  children,
}: {
  locale: string;
  path: string;
  title: string;
  titleLang?: string;
  context?: ReactNode;
  intro?: ReactNode;
  photograph?: {
    src: string;
    caption?: string;
    alt?: string;
    sharedCover?: boolean;
  };
  photographDetails?: ReactNode;
  paper?: boolean;
  children: ReactNode;
}) {
  return (
    <>
      <div className={styles.navigation}>
        <Masthead locale={locale} path={path} />
      </div>
      <main className={styles.page}>
        <header className={styles.opening} data-photo={Boolean(photograph)}>
          <div
            className={styles.openingCopy}
            data-route-photo-copy={photograph?.sharedCover || undefined}
          >
            {context && <div className={styles.context}>{context}</div>}
            <h1 lang={titleLang}>{title}</h1>
            {intro && <div className={styles.intro}>{intro}</div>}
          </div>
          {photograph && (
            <div>
              <figure className={styles.photograph}>
                <Image
                  data-route-photo={photograph.sharedCover || undefined}
                  src={photograph.src}
                  alt={photograph.alt ?? ""}
                  width={1536}
                  height={1024}
                  sizes="(max-width: 720px) 92vw, 53vw"
                  fetchPriority="high"
                  loading="eager"
                />
                {photograph.caption && (
                  <figcaption>{photograph.caption}</figcaption>
                )}
              </figure>
              {photographDetails}
            </div>
          )}
        </header>
        <div className={styles.body} data-paper={paper}>
          <div className={styles.inner}>{children}</div>
        </div>
      </main>
      <SiteFooter locale={locale} path={path} />
    </>
  );
}
