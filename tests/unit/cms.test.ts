import { describe, expect, it } from "vitest";
import { fixtureContent } from "../../src/lib/content/site";
import { parseContent, missingTranslations } from "../../src/sanity/contract";
import en from "../../messages/en.json";
import kk from "../../messages/kk.json";
import ru from "../../messages/ru.json";

function edition() {
  const content = structuredClone(fixtureContent);
  for (const group of [
    content.products,
    content.spaces,
    content.articles,
    content.homepage.slides,
  ])
    for (const row of group)
      row.image = "https://cdn.sanity.io/images/example/development/photo.webp";
  for (const branch of content.spaces)
    for (const detail of branch.details) detail.image = branch.image;
  return content;
}
function keys(object: object, path = ""): string[] {
  return Object.entries(object)
    .flatMap(([key, value]) =>
      typeof value === "object"
        ? keys(value, path + key + ".")
        : typeof value === "string" && value.trim()
          ? [path + key]
          : [],
    )
    .sort();
}
describe("localized editorial contracts", () => {
  it("has nonempty translations for every interface key in all three locales", () => {
    expect(keys(kk)).toEqual(keys(ru));
    expect(keys(en)).toEqual(keys(ru));
  });
  it("reads a full edition and falls back to Russian for missing copy and blocks", () => {
    const content = edition();
    content.settings.title.en = "  ";
    content.articles[0].blocks.kk = [];
    expect(missingTranslations(content)).toEqual([
      "settings.title.en",
      "articles.0.blocks.kk",
    ]);
    const parsed = parseContent(content, false);
    expect(parsed.settings.title.en).toBe(content.settings.title.ru);
    expect(parsed.articles[0].blocks.kk).toEqual(content.articles[0].blocks.ru);
  });
  it("reads localized branch photographs and tolerates older locations", () => {
    const content = edition();
    const branch = content.spaces[0];
    const caption = branch.details[0].caption;
    caption.en = "";
    expect(parseContent(content, false).spaces[0].details[0].caption?.en).toBe(
      caption.ru,
    );

    branch.details[0].image = "https://example.com/interior.webp";
    expect(() => parseContent(content, false)).toThrow();

    const legacy = { ...branch, details: undefined };
    expect(
      parseContent({ ...content, spaces: [legacy] }, false).spaces[0].details,
    ).toEqual([]);
  });
  it("rejects an invalid publication and isolates unfinished rows during preview", () => {
    const content = edition();
    content.products[0].image = "https://example.com/photo";
    content.spaces[0].coordinates = [181, 0];
    expect(() => parseContent(content, false)).toThrow();
    const preview = parseContent(content, true);
    expect(preview.products.map((p) => p.slug)).not.toContain(
      content.products[0].slug,
    );
    expect(preview.spaces).toHaveLength(0);
    expect(preview.articles).toHaveLength(content.articles.length);
  });
});
