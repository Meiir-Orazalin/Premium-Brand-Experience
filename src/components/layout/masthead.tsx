import { Navigation } from "./navigation";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { siteContent } from "@/lib/content/repository";
import { isLocale, locales } from "@/i18n/locales";
import styles from "./masthead.module.scss";
export async function Masthead({
  locale,
  path = "",
}: {
  locale: string;
  path?: string;
}) {
  const t = await getTranslations({ locale, namespace: "home" });
  const { settings } = await siteContent();
  if (!isLocale(locale)) throw new Error("Unknown locale");
  return (
    <header className={styles.bar}>
      <Navigation
        label={t("navigation")}
        items={settings.navigation.map((n) => ({
          label: n.title[locale],
          href: n.route === "home" ? `/${locale}` : `/${locale}/${n.route}`,
        }))}
      />
      <Link className={styles.mark} href={`/${locale}`} aria-label={t("brand")}>
        %M%
      </Link>
      <nav aria-label={t("label")}>
        {locales.map((code) => (
          <Link
            key={code}
            href={`/${code}${path}`}
            aria-current={code === locale ? "page" : undefined}
            hrefLang={code}
          >
            {code.toUpperCase()}
          </Link>
        ))}
      </nav>
    </header>
  );
}
