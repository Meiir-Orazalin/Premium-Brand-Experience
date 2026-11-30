import { copyFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
const require = createRequire(import.meta.url);
const folder = path.dirname(require.resolve("maplibre-gl/package.json"));
await mkdir("public/maplibre", { recursive: true });
for (const file of ["maplibre-gl-worker.mjs", "maplibre-gl-shared.mjs"])
  await copyFile(
    path.join(folder, "dist", file),
    path.join("public/maplibre", file),
  );
await copyFile(path.join(folder, "LICENSE.txt"), "public/maplibre/LICENSE.txt");
