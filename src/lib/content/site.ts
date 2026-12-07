import { fixtureHeroMedia } from "./hero-media";
import { articles, products, spaces, type Copy } from "./editorial";
import type { Content } from "@/sanity/contract";
import ru from "../../../messages/ru.json";
import kk from "../../../messages/kk.json";
import en from "../../../messages/en.json";
function localized(read: (p: typeof ru) => string): Copy {
  return { ru: read(ru), kk: read(kk), en: read(en) };
}
const routes = [
  "home",
  "about",
  "menu",
  "locations",
  "journal",
  "contact",
] as const;
const slides = (
  [
    {
      name: "brandScene",
      first: "line1",
      last: "line2",
      route: "about",
      image: fixtureHeroMedia.brand.image,
    },
    {
      name: "coffeeScene",
      first: "coffee1",
      last: "coffee2",
      route: "menu",
      image: fixtureHeroMedia.coffee.image,
    },
    {
      name: "spaceScene",
      first: "space1",
      last: "space2",
      route: "locations",
      image: fixtureHeroMedia.space.image,
    },
  ] as const
).map((s) => ({
  title: localized((p) => p.home[s.name]),
  line1: localized((p) => p.home[s.first]),
  line2: localized((p) => p.home[s.last]),
  action: localized((p) =>
    s.route === "about"
      ? p.home.discover
      : s.route === "menu"
        ? p.sections.fullMenu
        : p.sections.locations,
  ),
  image: s.image,
  route: s.route,
}));
export const fixtureContent: Content = {
  settings: {
    title: localized((p) => p.home.brand),
    navigation: routes.map((route) => ({
      title: localized((p) =>
        route === "home"
          ? p.home.home
          : route === "about"
            ? p.home.about
            : p.sections[route],
      ),
      route,
    })),
    socials: [],
    email: undefined,
    phone: undefined,
    seo: undefined,
  },
  homepage: {
    title: localized((p) => p.home.title),
    slides,
    products: products.map((x) => x.slug),
    spaces: spaces.map((x) => x.slug),
    posts: articles.map((x) => x.slug),
    seo: undefined,
  },
  products: products.map((x) => ({
    ...x,
    featured: x.featured,
    available: x.available,
    priceKzt: x.priceKzt,
  })),
  spaces: spaces.map((x) => ({
    ...x,
    address: x.address,
    hours: x.hours,
    coordinates: x.coordinates,
    details: x.details ?? [],
  })),
  articles: articles.map((x) => ({ ...x, seo: undefined })),
  productCategories: (["black", "milk"] as const).map((slug) => ({
    slug,
    title: localized((p) => p.sections[slug]),
  })),
  postCategories: (["ritual", "design"] as const).map((slug) => ({
    slug,
    title: localized((p) => p.journal[slug]),
  })),
};
export function selectedRecords<T extends { slug: string }>(
  items: T[],
  slugs: string[],
) {
  const bySlug = new Map(items.map((x) => [x.slug, x]));
  return slugs.flatMap((slug) => bySlug.get(slug) ?? []);
}
