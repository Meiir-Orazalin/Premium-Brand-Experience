import { it, expect } from "vitest";
import { spaces } from "../../src/lib/content/editorial";
import { directions, validPoint } from "../../src/features/locations/model";
it("validates coordinate bounds and exports directions only for verified branches", () => {
  for (const point of [[180, 91], [181, 0], [NaN, 0], [], null])
    expect(validPoint(point)).toBe(false);
  expect(directions(spaces[0])).toBeUndefined();
  expect(directions({ ...spaces[0], coordinates: [2, 3] })).toBeUndefined();
  expect(
    directions({ ...spaces[0], demo: false, coordinates: [2, 3] }),
  ).toContain("destination=3,2");
});
