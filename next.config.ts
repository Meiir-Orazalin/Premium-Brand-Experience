import { fixtureHeroMedia } from "./src/lib/content/hero-media";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { contentPolicy } from "./src/lib/security-headers";
import { siteOrigin } from "./src/lib/origin";
siteOrigin(process.env.SITE_URL);
const config: NextConfig = {
  poweredByHeader: false,
  experimental: { inlineCss: true },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" },
    ],
  },
  async redirects() {
    return [{ source: "/", destination: "/ru", permanent: false }];
  },
  async headers() {
    return [
      ...(process.env.CONTENT_SOURCE !== "sanity"
        ? [
            {
              source: "/:locale(ru|kk|en)",
              headers: [
                {
                  key: "Link",
                  value: `<${fixtureHeroMedia.brand.portrait}>; rel=preload; as=image; type="image/avif"; media="(max-width: 720px)"; fetchpriority=high`,
                },
              ],
            },
          ]
        : []),
      ...[
        { source: "/((?!studio(?:/|$)).*)", studio: false },
        { source: "/studio/:path*", studio: true },
      ].map(({ source, studio }) => ({
        source,
        headers: [
          {
            key: "Content-Security-Policy",
            value: contentPolicy(
              studio,
              process.env.NODE_ENV === "development",
            ),
          },
        ],
      })),
      {
        source: "/:path*",
        headers: [
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          ...(process.env.VERCEL_ENV === "preview"
            ? [{ key: "X-Robots-Tag", value: "noindex" }]
            : []),
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};
export default createNextIntlPlugin()(config);
