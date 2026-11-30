import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { Storytelling } from "@/features/home/storytelling";
import { SiteFooter } from "@/components/layout/site-footer";
import { getTranslations } from "next-intl/server";
import { Masthead } from "@/components/layout/masthead";
import { Hero } from "@/features/home/hero";
export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  return { title: `%M% · ${t("title")}` };
}
export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  if (!isLocale(locale)) notFound();
  const sections = await getTranslations({ locale, namespace: "sections" });
  const scenes = [
    {
      name: t("brandScene"),
      line1: t("line1"),
      line2: t("line2"),
      image: "/media/espresso-study.webp",
    },
    {
      name: t("coffeeScene"),
      line1: t("coffee1"),
      line2: t("coffee2"),
      image: "/media/coffee.webp",
    },
    {
      name: t("spaceScene"),
      line1: t("space1"),
      line2: t("space2"),
      image: "/media/space.webp",
    },
  ].map((s, i) => ({
    ...s,
    href: `/${locale}/${["about", "menu", "locations"][i]}`,
    action: [t("discover"), sections("fullMenu"), sections("locations")][i],
  }));
  return (
    <>
      <main>
        <Hero
          scenes={scenes}
          culture={t("culture")}
          caption={t("illustration")}
          controls={t("scenes")}
          play={t("play")}
          pause={t("pause")}
        >
          <Masthead locale={locale} />
        </Hero>
        <Storytelling locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
