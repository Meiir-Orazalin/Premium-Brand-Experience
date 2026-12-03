import { fixtureHeroPortrait } from "@/lib/content/hero-media";
import { pageMetadata } from "@/lib/seo";
import { siteOrigin } from "@/lib/origin";
import { sceneVideo } from "@/lib/content/video";
import { siteContent, isDemo } from "@/lib/content/repository";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { Storytelling } from "@/features/home/storytelling";
import { SiteFooter } from "@/components/layout/site-footer";
import { getTranslations } from "next-intl/server";
import { Masthead } from "@/components/layout/masthead";
import { Hero } from "@/features/home/hero";
export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const site = await siteContent();
  const seo = site.homepage.seo ?? site.settings.seo;
  const summaries = await getTranslations({ locale, namespace: "seo" });
  return pageMetadata(
    locale,
    "",
    `%M% · ${seo?.title[locale] ?? site.homepage.title[locale]}`,
    seo?.description[locale] ?? summaries("home"),
  );
}
export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  if (!isLocale(locale)) notFound();
  const site = await siteContent();
  const scenes = site.homepage.slides.map((s) => ({
    name: s.title[locale],
    video: sceneVideo(process.env.CLOUDINARY_CLOUD_NAME, s.videoPublicId),
    line1: s.line1[locale],
    line2: s.line2[locale],
    href: `/${locale}/${s.route}`,
    image: s.image,
    portrait: fixtureHeroPortrait(s.image),
    action: s.action[locale],
  }));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "%M%",
            url: siteOrigin(process.env.SITE_URL),
            inLanguage: ["ru", "kk", "en"],
          }).replace(/</g, "\\u003c"),
        }}
      />
      <main>
        <Hero
          scenes={scenes}
          culture={t("culture")}
          caption={isDemo() ? t("illustration") : ""}
          controls={t("scenes")}
          play={t("play")}
          pause={t("pause")}
        >
          <Masthead locale={locale} />
        </Hero>
        <Storytelling locale={locale} />
      </main>
      <SiteFooter locale={locale} home />
    </>
  );
}
