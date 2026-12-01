import "server-only";
import { cache } from "react";
import { cookies, draftMode } from "next/headers";
import { contentSource, readStory, type ContentRepository } from "./story";
import { fixtures } from "./fixtures";
import { fixtureContent } from "./site";
import { sanityClient } from "../../sanity/client";
import { configuration } from "../../sanity/config";
import { parseContent, missingTranslations } from "../../sanity/contract";
import { contentQuery } from "../../sanity/query";
export const isDemo = () =>
  contentSource(process.env.CONTENT_SOURCE) === "fixture";
async function fetchData(query: string, tag: string, draft: boolean) {
  const perspective = draft
    ? await (
        await import("next-sanity/live")
      ).resolvePerspectiveFromCookies({ cookies: await cookies() })
    : "published";
  const options = draft
    ? { cache: "no-store" as const }
    : { next: { revalidate: 900, tags: [tag, "content"] } };
  return sanityClient(draft).fetch(query, {}, { ...options, perspective });
}
export function repository(): ContentRepository {
  if (isDemo()) return fixtures;
  configuration();
  return {
    async story() {
      return readStory(
        await fetchData(
          '*[_type=="aboutPage" && _id=="aboutPage"][0]{title,body}',
          "aboutPage",
          (await draftMode()).isEnabled,
        ),
      );
    },
  };
}
export const siteContent = cache(async (publishedOnly = false) => {
  if (isDemo()) return fixtureContent;
  const draft = !publishedOnly && (await draftMode()).isEnabled;
  const result = await fetchData(contentQuery, "site", draft);
  const gaps = missingTranslations(result);
  if (gaps.length)
    console.warn("Missing editorial translations", gaps.slice(0, 25));
  return parseContent(result, draft);
});
