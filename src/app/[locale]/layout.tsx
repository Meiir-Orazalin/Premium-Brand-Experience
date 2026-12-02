import { PageTransition } from "@/motion/page-transition";
import { Preview } from "@/sanity/preview";
import { notFound } from "next/navigation";
import { RouteStateProvider } from "@/components/layout/route-state";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { isLocale, locales } from "@/i18n/locales";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "states" });
  const value = {
    locale,
    missing: t("missing"),
    home: t("home"),
    loading: t("loading"),
    error: t("error"),
    retry: t("retry"),
  };
  return (
    <html lang={locale}>
      <body>
        <RouteStateProvider value={value}>
          {children}
          <PageTransition />
          <Preview exitLabel={t("exitPreview")} />
        </RouteStateProvider>
      </body>
    </html>
  );
}
