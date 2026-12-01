// Vercel negotiates HTTP/2 or newer. Exercise multiplexing on loopback while
// forwarding requests to the unmodified production Next server.
import { createSecureServer } from "node:http2";
import { request as requestHttp } from "node:http";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawn, execFileSync } from "node:child_process";
import { createRequire } from "node:module";
const directory = mkdtempSync(join(tmpdir(), "m-coffee-lh-"));
const key = join(directory, "key.pem"),
  cert = join(directory, "cert.pem");
execFileSync(
  "openssl",
  [
    "req",
    "-x509",
    "-newkey",
    "rsa:2048",
    "-nodes",
    "-keyout",
    key,
    "-out",
    cert,
    "-days",
    "1",
    "-subj",
    "/CN=localhost",
  ],
  { stdio: "ignore" },
);
const next = spawn(
  process.execPath,
  [
    createRequire(import.meta.url).resolve("next/dist/bin/next"),
    "start",
    "-H",
    "127.0.0.1",
    "-p",
    "3022",
  ],
  { stdio: ["ignore", "pipe", "inherit"] },
);
const forbidden = new Set([
  "connection",
  "keep-alive",
  "transfer-encoding",
  "upgrade",
  "proxy-connection",
]);
const headers = (input) =>
  Object.fromEntries(
    Object.entries(input).filter(
      ([key]) => !key.startsWith(":") && !forbidden.has(key),
    ),
  );
const server = createSecureServer(
  { key: readFileSync(key), cert: readFileSync(cert) },
  (req, res) => {
    const upstream = requestHttp(
      {
        hostname: "127.0.0.1",
        port: 3022,
        path: req.url,
        method: req.method,
        headers: headers(req.headers),
      },
      (response) => {
        res.writeHead(response.statusCode ?? 502, headers(response.headers));
        response.pipe(res);
      },
    );
    upstream.on("error", () => {
      if (!res.headersSent) res.writeHead(502);
      res.end();
    });
    req.pipe(upstream);
  },
);
rmSync(directory, { recursive: true, force: true });
next.stdout.on("data", (chunk) => {
  if (/Ready in/i.test(String(chunk)))
    server.listen(3021, "127.0.0.1", () => console.log("Ready for Lighthouse"));
});
next.on("exit", (code) => {
  server.close();
  process.exit(code ?? 0);
});
for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"])
  process.on(signal, () => {
    server.close();
    next.kill("SIGTERM");
  });
