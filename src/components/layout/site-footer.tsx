import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { siteContent } from "@/lib/content/repository";
import { isLocale, locales } from "@/i18n/locales";
import styles from "./site-footer.module.scss";
export async function SiteFooter({
  locale,
  path = "",
  home = false,
}: {
  locale: string;
  path?: string;
  home?: boolean;
}) {
  const t = await getTranslations({ locale, namespace: "sections" });
  const { settings } = await siteContent();
  if (!isLocale(locale)) throw new Error("Unknown locale");
  return (
    <footer className={styles.footer} data-home-footer={home || undefined}>
      <div>
        <nav aria-label={t("navigation")}>
          {settings.navigation
            .filter((n) => n.route !== "home")
            .map((n) => (
              <Link href={`/${locale}/${n.route}`} key={n.route}>
                {n.title[locale]}
              </Link>
            ))}
          {settings.socials.map((s) => (
            <a key={s.url} href={s.url}>
              {s.title[locale]}
            </a>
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
