import { expect, test } from "@playwright/test";
test("selects all scenes and toggles playback", async ({ page }) => {
  await page.clock.install();
  await page.goto("/en");
  await page.getByRole("button", { name: "Coffee", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "A cup of quiet.",
  );
  await page.getByRole("button", { name: "Spaces", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Room to linger.",
  );
  await page.getByRole("button", { name: "Play scenes" }).click();
  await expect(
    page.getByRole("button", { name: "Pause scenes" }),
  ).toBeVisible();
  await page.clock.runFor(9100);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "More than coffee.",
  );
  await page.getByRole("button", { name: "Pause scenes" }).click();
  await page.clock.runFor(9200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "More than coffee.",
  );
});
test("mobile navigation and missing photography preserve access", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.route("**/_next/image*", (route) => route.abort());
  await page.route("**/media/hero-*-portrait.avif", (route) => route.abort());
  await page.goto("/en");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByText("Explore", { exact: true }).click();
  await page.keyboard.press("Escape");
  await expect(
    page
      .locator("header")
      .getByRole("link", { name: "Our philosophy", exact: true }),
  ).toBeHidden();
  await page.keyboard.press("Enter");
  await page
    .locator("header")
    .getByRole("link", { name: "Our philosophy", exact: true })
    .click();
  await expect(page).toHaveURL(/\/en\/about$/);
});
test("fits each localized scene at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  for (const locale of ["ru", "kk", "en"]) {
    await page.goto("/" + locale);
    const cards = page
      .locator("section")
      .first()
      .getByRole("group")
      .getByRole("button");
    for (const card of await cards.all()) {
      await card.click();
      await page.evaluate(() => document.fonts.ready);
      const visible = await page.locator("h1").evaluate((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        return [...range.getClientRects()].every(
          (r) => r.left >= 0 && r.right <= innerWidth,
        );
      });
      expect(visible).toBe(true);
      expect(
        (await card.boundingBox())!.x + (await card.boundingBox())!.width,
      ).toBeLessThanOrEqual(320);
    }
  }
});

test("recovers a blocked mobile portrait with its landscape source", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route("**/media/hero-brand-portrait.avif", (route) =>
    route.abort(),
  );
  await page.goto("/en");
  const photograph = page.locator('[data-scene-layer="current"] img');
  await expect
    .poll(() =>
      photograph.evaluate((el: HTMLImageElement) => ({
        decoded: el.naturalWidth > 0,
        landscape: decodeURIComponent(el.currentSrc).includes(
          "/media/hero-brand.webp",
        ),
      })),
    )
    .toEqual({ decoded: true, landscape: true });
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "More than coffee.",
  );
});

test("recovers a failed landscape when resizing to the available portrait", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1200, height: 800 });
  await page.route("**/_next/image?**", (route) => {
    const params = new URL(route.request().url()).searchParams;
    return params.get("url") === "/media/hero-brand.webp"
      ? route.abort()
      : route.continue();
  });
  await page.goto("/en");
  const layer = page.locator('[data-scene-layer="current"]');
  await expect(layer).toHaveAttribute("data-unavailable", "");
  await page.setViewportSize({ width: 390, height: 844 });
  await expect
    .poll(() =>
      layer
        .locator("img")
        .evaluate(
          (image: HTMLImageElement) =>
            image.naturalWidth > 0 &&
            image.currentSrc.endsWith("/media/hero-brand-portrait.avif"),
        ),
    )
    .toBe(true);
  await expect(layer).not.toHaveAttribute("data-unavailable", "");
});
