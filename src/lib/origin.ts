export function siteOrigin(input: string = "http://localhost:3000") {
  const url = new URL(input);
  if (
    process.env.VERCEL_ENV === "production" &&
    (url.protocol !== "https:" ||
      !url.hostname.includes(".") ||
      /(^localhost$|\.localhost$|^\d+\.\d+\.\d+\.\d+$)/.test(url.hostname))
  )
    throw new Error("Production requires SITE_URL with a public HTTPS domain");
  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error("SITE_URL must contain only an HTTP or HTTPS origin");
  }
  return url.origin;
}
