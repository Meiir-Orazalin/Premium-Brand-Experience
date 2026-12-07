import type { Copy, Feature } from "@/lib/content/editorial";
export interface Branch extends Feature {
  coordinates?: [number, number];
  address?: Copy;
  hours?: Copy;
  demo: boolean;
  details?: { image: string; caption: Copy }[];
}
export function validPoint(value: unknown): value is [number, number] {
  return (
    Array.isArray(value) &&
    value.length === 2 &&
    value.every((n) => typeof n === "number" && Number.isFinite(n)) &&
    Math.abs(value[0]) <= 180 &&
    Math.abs(value[1]) <= 90
  );
}
export function directions(branch: Branch) {
  if (branch.demo || !validPoint(branch.coordinates)) return;
  const [lng, lat] = branch.coordinates;
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}
