import { test, expect } from "@playwright/test";
test("mobile collection filters, expands details and links to the catalog", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/en");
  await page.getByRole("button", { name: "Milk coffee", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Espresso", exact: true }),
  ).toHaveCount(0);
  const item = page
    .getByRole("article")
    .filter({ has: page.getByRole("heading", { name: "Cappuccino" }) });
  await item.locator("summary").click();
  await expect(
    item.getByText("A drawing on the surface, gone with the first sip."),
  ).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeAttached();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
  await page.getByRole("link", { name: "Full menu", exact: true }).click();
  await expect(page).toHaveURL(/\/en\/menu$/);
});
test("each localized homepage destination resolves", async ({
  page,
  request,
}) => {
  for (const locale of ["ru", "kk", "en"]) {
    await page.goto("/" + locale);
    const links = await page
      .locator("a")
      .evaluateAll((anchors) => [
        ...new Set(anchors.map((a) => (a as HTMLAnchorElement).href)),
      ]);
    for (const href of links)
      expect((await request.get(href)).status(), href).toBe(200);
  }
});
