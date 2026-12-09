import { pageMetadata } from "@/lib/seo";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { EditorialPage } from "@/components/layout/editorial-page";
import { siteContent } from "@/lib/content/repository";
import { BranchVisit } from "@/features/locations/branch-visit";
import Image from "next/image";
import { PhotoReturnLink } from "@/components/ui/photo-return-link";
import styles from "@/features/locations/branch-detail.module.scss";
export async function generateStaticParams() {
  const { spaces } = await siteContent(true);
  return spaces.map((i) => ({ slug: i.slug }));
}
export async function generateMetadata({
  params,
}: PageProps<"/[locale]/locations/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const { spaces } = await siteContent();
  const branch = spaces.find((b) => b.slug === slug);
  if (!branch) notFound();
  return pageMetadata(
    locale,
    `/locations/${slug}`,
    `${branch.title[locale]} · %M%`,
    branch.body[locale],
  );
}
export default async function Page({
  params,
}: PageProps<"/[locale]/locations/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getTranslations({ locale, namespace: "sections" });
  const { spaces } = await siteContent();
  const item = spaces.find((i) => i.slug === slug);
  if (!item) notFound();
  const loc = await getTranslations({ locale, namespace: "location" });
  const photos = item.details;
  return (
    <EditorialPage
      locale={locale}
      path={`/locations/${slug}`}
      title={item.title[locale]}
      context={
        <PhotoReturnLink href={`/${locale}/locations`}>
          {t("locations")}
        </PhotoReturnLink>
      }
      intro={<p>{item.body[locale]}</p>}
      photograph={{
        src: item.image,
        sharedCover: true,
        caption: item.demo ? loc("demo") : undefined,
      }}
      photographDetails={
        <BranchVisit
          branch={item}
          locale={locale}
          labels={{
            visit: loc("visit"),
            address: loc("address"),
            hours: loc("hours"),
            directions: loc("directions"),
          }}
        />
      }
    >
      {!!photos.length && (
        <section className={styles.gallery} aria-labelledby="interior-heading">
          <div className={styles.galleryHeading}>
            <h2 id="interior-heading">{loc("interior")}</h2>
            {item.demo && <p>{loc("demo")}</p>}
          </div>
          <div className={styles.galleryGrid}>
            {photos.map(({ image, caption }, index) => (
              <figure className={styles.detail} key={image + index}>
                <Image
                  src={image}
                  alt={caption[locale]}
                  width={1200}
                  height={1000}
                  sizes={
                    index % 2 === 0
                      ? "(max-width: 720px) 92vw, 32vw"
                      : "(max-width: 720px) 92vw, 48vw"
                  }
                />
                <figcaption aria-hidden="true">{caption[locale]}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
      <PhotoReturnLink href={`/${locale}/locations`}>
        {loc("back")}
      </PhotoReturnLink>
    </EditorialPage>
  );
}
