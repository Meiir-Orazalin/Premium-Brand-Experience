import { expect, it } from "vitest";
import { products } from "../../src/lib/content/editorial";
import { filterProducts, priceLabel } from "../../src/features/menu/catalog";
it("preserves editorial order and includes only matching categories", () => {
  expect(filterProducts(products, "all")).toEqual(products);
  expect(filterProducts(products, "milk").map((p) => p.slug)).toEqual([
    "cappuccino",
    "flat-white",
    "cortado",
  ]);
  expect(filterProducts([], "black")).toEqual([]);
});
it("omits unknown prices and formats verified KZT including zero", () => {
  for (const value of [undefined, -1, NaN])
    expect(priceLabel(value, "ru")).toBeUndefined();
  expect(priceLabel(0, "en")).toMatch(/0/);
  expect(priceLabel(2500, "kk")).toContain("₸");
});
