import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/origin";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/studio", "/api/"] },
    sitemap: siteOrigin(process.env.SITE_URL) + "/sitemap.xml",
  };
}
