import { videoId } from "../lib/content/video.ts";
import {
  defineField,
  defineType,
  defineArrayMember,
  type FieldDefinition,
} from "sanity";
const required = (name: string, type: string, title?: string) =>
  defineField({ name, type, title, validation: (r) => r.required() });
const languageFields = (type: string) =>
  ["ru", "kk", "en"].map((name) =>
    defineField({
      name,
      title: name.toUpperCase(),
      type,
      validation: (r) =>
        name === "ru"
          ? r.required()
          : r.required().warning("Russian fallback will be used"),
    }),
  );
const localizedText = defineType({
  name: "localizedText",
  type: "object",
  fields: languageFields("text"),
});
const richText = defineType({
  name: "richText",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Paragraph", value: "normal" },
        { title: "Heading", value: "h2" },
        { title: "Quotation", value: "blockquote" },
      ],
      marks: {
        decorators: [
          { title: "Strong", value: "strong" },
          { title: "Emphasis", value: "em" },
        ],
        annotations: [],
      },
    }),
  ],
});
const localizedRichText = defineType({
  name: "localizedRichText",
  type: "object",
  fields: languageFields("richText"),
});
const titleField = () => required("title", "localizedText");
const slugField = () =>
  defineField({
    name: "slug",
    type: "slug",
    options: { source: "title.en" },
    validation: (r) =>
      r
        .required()
        .custom(
          (s) =>
            !s?.current ||
            /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s.current) ||
            "Use a stable lower-case URL slug",
        ),
  });
const image = () =>
  defineField({
    name: "image",
    type: "image",
    options: { hotspot: true },
    validation: (r) => r.required().assetRequired(),
  });
const body = () => required("body", "localizedText");
const ref = (name: string, type: string) =>
  defineField({
    name,
    type: "reference",
    to: [{ type }],
    validation: (r) => r.required(),
  });
const refs = (name: string, type: string) =>
  defineField({
    name,
    type: "array",
    of: [defineArrayMember({ type: "reference", to: [{ type }] })],
    validation: (r) => r.unique(),
  });
const seo = defineType({
  name: "seo",
  type: "object",
  fields: [titleField(), required("description", "localizedText")],
});
const doc = (name: string, title: string, fields: FieldDefinition[]) =>
  defineType({
    name,
    title,
    type: "document",
    fields,
    preview: {
      select: { title: "title.ru", media: "image" },
      prepare: ({ title: label, media }) => ({ title: label || title, media }),
    },
  });
const editorial = () => [titleField(), slugField(), body(), image()];
export const routeKeys = [
  "home",
  "about",
  "menu",
  "locations",
  "journal",
  "contact",
] as const;
export const schemaTypes = [
  localizedText,
  richText,
  localizedRichText,
  seo,
  doc("siteSettings", "Site settings", [
    titleField(),
    defineField({
      name: "email",
      type: "string",
      validation: (r) => r.email(),
    }),
    defineField({
      name: "phone",
      type: "string",
      validation: (r) => r.regex(/^\+?[0-9 ()-]{5,24}$/),
    }),
    refs("navigation", "navigation"),
    refs("socials", "socialLink"),
    defineField({ name: "seo", type: "seo" }),
  ]),
  doc("navigation", "Navigation link", [
    titleField(),
    defineField({
      name: "route",
      type: "string",
      options: { list: [...routeKeys] },
      validation: (r) => r.required(),
    }),
  ]),
  doc("socialLink", "Social link", [
    titleField(),
    defineField({
      name: "url",
      type: "url",
      validation: (r) => r.required().uri({ scheme: ["https"] }),
    }),
  ]),
  doc("homepage", "Homepage", [
    titleField(),
    defineField({
      name: "slides",
      type: "array",
      of: [{ type: "reference", to: [{ type: "heroSlide" }] }],
      validation: (r) => r.required().unique().length(3),
    }),
    refs("products", "menuItem"),
    refs("spaces", "location"),
    refs("posts", "journalPost"),
    defineField({ name: "seo", type: "seo" }),
  ]),
  doc("heroSlide", "Hero scene", [
    titleField(),
    defineField({
      name: "videoPublicId",
      title: "Approved Cloudinary video ID",
      type: "string",
      validation: (r) => r.regex(videoId),
    }),
    required("line1", "localizedText"),
    required("line2", "localizedText"),
    required("action", "localizedText"),
    defineField({
      name: "route",
      type: "string",
      options: { list: ["about", "menu", "locations"] },
      validation: (r) => r.required(),
    }),
    image(),
  ]),
  doc("aboutPage", "Brand story", [titleField(), body()]),
  doc("menuCategory", "Menu category", [titleField(), slugField()]),
  doc("menuItem", "Menu item", [
    ...editorial(),
    ref("category", "menuCategory"),
    defineField({
      name: "priceKzt",
      title: "Verified price in KZT",
      type: "number",
      validation: (r) => r.min(0),
    }),
    defineField({ name: "available", type: "boolean" }),
    defineField({ name: "featured", type: "boolean" }),
  ]),
  doc("location", "Location", [
    ...editorial(),
    defineField({
      name: "details",
      title: "Interior photographs",
      type: "array",
      of: [
        defineArrayMember({
          name: "interiorDetail",
          type: "object",
          fields: [image(), required("caption", "localizedText")],
          preview: { select: { title: "caption.ru", media: "image" } },
        }),
      ],
    }),
    defineField({ name: "coordinates", type: "geopoint" }),
    defineField({ name: "address", type: "localizedText" }),
    defineField({ name: "hours", type: "localizedText" }),
    defineField({ name: "demo", type: "boolean", initialValue: true }),
  ]),
  doc("journalCategory", "Journal category", [titleField(), slugField()]),
  doc("journalPost", "Journal article", [
    ...editorial(),
    ref("category", "journalCategory"),
    required("date", "date"),
    required("blocks", "localizedRichText"),
    defineField({ name: "featured", type: "boolean" }),
    defineField({ name: "seo", type: "seo" }),
  ]),
];
