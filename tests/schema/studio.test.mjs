import assert from "node:assert/strict";
import { it } from "node:test";
import { createSchema } from "sanity";
import { schemaTypes } from "../../src/sanity/schema.ts";
it("compiles editorial documents, localized fields and their references", () => {
  const schema = createSchema({ name: "editorial", types: schemaTypes });
  for (const type of [
    "siteSettings",
    "homepage",
    "heroSlide",
    "aboutPage",
    "menuCategory",
    "menuItem",
    "location",
    "journalPost",
    "journalCategory",
    "navigation",
    "socialLink",
    "seo",
    "localizedText",
    "localizedRichText",
  ]) {
    assert.equal(schema.get(type)?.name, type);
  }
});
