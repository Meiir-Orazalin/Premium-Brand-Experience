import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { locales } from "@/i18n/locales";
import styles from "./site-footer.module.scss";
export async function SiteFooter({
  locale,
  path = "",
}: {
  locale: string;
  path?: string;
}) {
  const t = await getTranslations({ locale, namespace: "sections" });
  return (
    <footer className={styles.footer}>
      <div>
        <nav aria-label={t("navigation")}>
          {["about", "menu", "locations", "journal", "contact"].map((s) => (
            <Link href={`/${locale}/${s}`} key={s}>
              {t(s)}
            </Link>
          ))}
        </nav>
        <nav aria-label={t("language")}>
          {locales.map((l) => (
            <Link key={l} href={`/${l}${path}`} hrefLang={l}>
              {l.toUpperCase()}
            </Link>
          ))}
        </nav>
      </div>
      <Link className={styles.mark} href={`/${locale}`} aria-label="%M% Coffee">
        %M%
      </Link>
    </footer>
  );
}
