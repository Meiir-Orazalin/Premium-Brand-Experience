import "server-only";
import { createClient } from "@sanity/client";
import { configuration } from "./config";
export function sanityClient(draft = false) {
  const token = draft ? process.env.SANITY_API_READ_TOKEN : undefined;
  if (draft && !token)
    throw new Error("SANITY_API_READ_TOKEN is required for preview");
  return createClient({
    ...configuration(),
    token,
    useCdn: !draft,
    perspective: draft ? "drafts" : "published",
    stega: draft
      ? {
          enabled: true,
          studioUrl: "/studio",
          filter: ({ sourcePath }) =>
            ["ru", "kk", "en", "text"].includes(String(sourcePath.at(-1))),
        }
      : false,
  });
}
