import { expect, test } from "@playwright/test";
test("searches the independent list and retains access after a map failure", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.route("https://tiles.openfreemap.org/**", (r) => r.abort());
  await page.goto("/en/locations");
  const search = page.getByRole("searchbox");
  await search.fill("Missing");
  await expect(page.getByRole("status")).toHaveText("No matching spaces.");
  await search.fill("window");
  await page.getByRole("button", { name: "Open map" }).click();
  await expect(
    page.getByRole("link", { name: "The window room" }),
  ).toBeVisible();
  await expect(
    page.getByText("The map could not load. Browse the spaces in the list."),
  ).toBeVisible();
  await search.fill("Missing");
  const empty = page
    .getByRole("status")
    .filter({ hasText: "No matching spaces." });
  await expect(empty).toHaveText("No matching spaces.");
  const map = page.getByRole("complementary");
  expect((await map.boundingBox())!.x).toBeGreaterThan(
    (await empty.boundingBox())!.x,
  );
  await search.fill("window");
  await page.getByRole("button", { name: "Close map" }).click();
  await page.getByRole("link", { name: "The window room" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "The window room",
  );
  await expect(page.getByRole("link", { name: "Directions" })).toHaveCount(0);
});
