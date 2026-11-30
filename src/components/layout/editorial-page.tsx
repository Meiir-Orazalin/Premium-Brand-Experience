import type { ReactNode } from "react";
import { Masthead } from "./masthead";
import { SiteFooter } from "./site-footer";
import styles from "./editorial-page.module.scss";
export async function EditorialPage({
  locale,
  path,
  title,
  children,
}: {
  locale: string;
  path: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <div className={styles.wrap}>
        <Masthead locale={locale} path={path} />
        <main>
          <h1>{title}</h1>
          {children}
        </main>
      </div>
      <SiteFooter locale={locale} path={path} />
    </>
  );
}
