import { videoId } from "../lib/content/video";
import { z } from "zod";
import type { PortableTextBlock } from "@portabletext/types";
import type { Locale } from "@/i18n/locales";
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const copy = z
  .object({
    ru: z.string().trim().min(1),
    kk: z.string().nullish(),
    en: z.string().nullish(),
  })
  .transform((x) => ({
    ru: x.ru,
    kk: x.kk?.trim() || x.ru,
    en: x.en?.trim() || x.ru,
  }));
const optional = <T extends z.ZodType>(s: T) =>
  s.nullish().transform((x) => x ?? undefined);
const many = <T extends z.ZodType>(s: T) =>
  z
    .array(s)
    .nullish()
    .transform((x) => x ?? []);
const photo = z
  .string()
  .url()
  .refine(
    (s) =>
      new URL(s).origin === "https://cdn.sanity.io" &&
      new URL(s).pathname.startsWith("/images/"),
    "Expected a Sanity image asset",
  );
const feature = z.object({ slug, title: copy, body: copy, image: photo });
const category = z.object({ slug, title: copy });
const nav = z.object({
  title: copy,
  route: z.enum(["home", "about", "menu", "locations", "journal", "contact"]),
});
const social = z.object({ title: copy, url: z.url({ protocol: /^https$/ }) });
const seo = z.object({ title: copy, description: copy });
const block = z.object({
  _type: z.literal("block"),
  _key: z.string(),
  style: z.enum(["normal", "h2", "blockquote"]).optional(),
  markDefs: z.array(z.never()).optional(),
  children: z.array(
    z.object({
      _type: z.literal("span"),
      _key: z.string(),
      text: z.string(),
      marks: z.array(z.enum(["strong", "em"])).optional(),
    }),
  ),
  listItem: z.enum(["bullet", "number"]).optional(),
  level: z.number().optional(),
});
const blocks = z
  .array(block)
  .min(1)
  .transform((v) => v as PortableTextBlock[]);
const optionalBlocks = z.preprocess(
  (value) => (Array.isArray(value) && !value.length ? undefined : value),
  blocks.nullish(),
);
const localizedBlocks = z
  .object({ ru: blocks, kk: optionalBlocks, en: optionalBlocks })
  .transform((v) => ({ ru: v.ru, kk: v.kk ?? v.ru, en: v.en ?? v.ru }));
export const contract = z.object({
  settings: z.object({
    title: copy,
    email: optional(z.email()),
    phone: optional(z.string().regex(/^\+?[0-9 ()-]{5,24}$/)),
    navigation: many(nav),
    socials: many(social),
    seo: optional(seo),
  }),
  homepage: z.object({
    title: copy,
    seo: optional(seo),
    slides: z
      .array(
        z.object({
          title: copy,
          videoPublicId: z.string().regex(videoId).nullish(),
          line1: copy,
          line2: copy,
          action: copy,
          route: z.enum(["about", "menu", "locations"]),
          image: photo,
        }),
      )
      .length(3),
    products: many(slug),
    spaces: many(slug),
    posts: many(slug),
  }),
  productCategories: z.array(category),
  postCategories: z.array(category),
  products: z.array(
    feature.extend({
      featured: optional(z.boolean()),
      priceKzt: optional(z.number().nonnegative()),
      available: optional(z.boolean()),
      category: slug,
    }),
  ),
  spaces: z.array(
    feature.extend({
      address: optional(copy),
      hours: optional(copy),
      details: many(z.object({ image: photo, caption: copy })),
      coordinates: optional(
        z.tuple([z.number().min(-180).max(180), z.number().min(-90).max(90)]),
      ),
      demo: z
        .boolean()
        .nullish()
        .transform((x) => x ?? true),
    }),
  ),
  articles: z.array(
    feature.extend({
      featured: z
        .boolean()
        .nullish()
        .transform((x) => x ?? false),
      category: slug,
      date: z.iso.date(),
      blocks: localizedBlocks,
      seo: optional(seo),
    }),
  ),
});
export type Content = z.output<typeof contract>;
export function missingTranslations(value: unknown, path = ""): string[] {
  if (!value || typeof value !== "object") return [];
  if ("ru" in value)
    return (["kk", "en"] as Locale[])
      .filter((l) => {
        const field = Reflect.get(value, l);
        return typeof field === "string"
          ? !field.trim()
          : !Array.isArray(field) || !field.length;
      })
      .map((l) => path + "." + l);
  return Object.entries(value).flatMap(([k, v]) =>
    missingTranslations(v, path ? path + "." + k : k),
  );
}

// Editors can create a document before providing its required fields. Keep
// these unfinished rows out of previews while strictly checking publications.
export function parseContent(value: unknown, preview: boolean): Content {
  if (!preview || !value || typeof value !== "object")
    return contract.parse(value);
  const record = { ...value } as Record<string, unknown>;
  for (const key of [
    "products",
    "spaces",
    "articles",
    "productCategories",
    "postCategories",
  ] as const) {
    const rows = record[key];
    if (Array.isArray(rows))
      record[key] = rows.filter(
        (row) => contract.shape[key].element.safeParse(row).success,
      );
  }
  return contract.parse(record);
}
