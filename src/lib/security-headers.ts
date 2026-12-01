export function contentPolicy(studio: boolean, development: boolean) {
  const sanity = "https://*.sanity.io https://*.sanity-cdn.com";
  const script = [
    "'self'",
    "'unsafe-inline'",
    development && "'unsafe-eval'",
    studio && "https://core.sanity-cdn.com",
  ]
    .filter(Boolean)
    .join(" ");
  return [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'self'",
    `script-src ${script}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob: https://cdn.sanity.io${studio ? " " + sanity : ""}`,
    "font-src 'self' data:",
    "worker-src 'self' blob:",
    "media-src 'self' https://res.cloudinary.com",
    `connect-src 'self' https://tiles.openfreemap.org ${sanity} wss://*.sanity.io${development ? " ws://localhost:* ws://127.0.0.1:*" : ""}`,
    `frame-src 'self'${studio ? " " + sanity : ""}`,
    "form-action 'self'",
  ].join("; ");
}
