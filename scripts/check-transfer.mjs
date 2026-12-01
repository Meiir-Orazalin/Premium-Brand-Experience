import { readdir, readFile } from "node:fs/promises";
const directory = ".lighthouseci";
const files = (await readdir(directory)).filter((name) =>
  /^lhr-.*\.json$/.test(name),
);
if (!files.length) throw new Error("No mobile Lighthouse runs found");
for (const name of files) {
  const report = JSON.parse(await readFile(directory + "/" + name, "utf8"));
  const requests = report.audits["network-requests"].details.items;
  const size = (predicate) =>
    requests.filter(predicate).reduce((total, r) => total + r.transferSize, 0);
  const poster = requests.filter(
    (r) =>
      r.resourceType === "Image" &&
      new URL(r.url).pathname === "/media/espresso-study-mobile.avif",
  );
  if (!poster.length)
    throw new Error("Expected the first hero photograph to load");
  const budgets = [
    ["JavaScript", size((r) => r.resourceType === "Script"), 250 * 1024],
    ["Fonts", size((r) => r.resourceType === "Font"), 200 * 1024],
    [
      "Hero photograph",
      Math.max(...poster.map((r) => r.transferSize)),
      300 * 1024,
    ],
    ["Total", size(() => true), 1024 * 1024],
  ];
  for (const [resource, actual, limit] of budgets) {
    console.log(name, resource, actual, "bytes");
    if (actual > limit)
      throw new Error(
        resource + " exceeds the transfer budget of " + limit + " bytes",
      );
  }
}
