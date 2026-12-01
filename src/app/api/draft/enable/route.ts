import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { sanityClient } from "@/sanity/client";
export function GET(request: Request) {
  if (
    process.env.CONTENT_SOURCE !== "sanity" ||
    !process.env.SANITY_API_READ_TOKEN
  )
    return new Response("Preview unavailable", { status: 503 });
  return defineEnableDraftMode({
    client: sanityClient(true).withConfig({ stega: false }),
  }).GET(request);
}
