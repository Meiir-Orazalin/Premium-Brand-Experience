import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("publishes canonical translations, sitemap, crawler rules and security headers", async ({
  page,
  request,
}) => {
  const origin = process.env.SITE_URL ?? "http://localhost:3000";
  const response = await page.goto("/kk/journal/window-light");
  expect(response?.headers()["content-security-policy"]).toContain(
    "object-src 'none'",
  );
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
    "href",
    origin + "/kk/journal/window-light",
  );
  for (const locale of ["ru", "kk", "en"])
    await expect(page.locator(`link[hreflang="${locale}"]`)).toHaveAttribute(
      "href",
      new RegExp("/" + locale + "/journal/window-light$"),
    );
  await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute(
    "href",
    origin + "/ru/journal/window-light",
  );
  expect(await (await request.get("/sitemap.xml")).text()).toContain(
    "/ru/locations/window-room",
  );
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "Disallow: /studio",
  );
});
test("public pages reflow and pass automated accessibility checks", async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 768, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [
      "/ru",
      "/kk/menu",
      "/ru/locations",
      "/en/about",
      "/kk/journal",
      "/en/contact",
      "/kk/locations/window-room",
      "/ru/journal/window-light",
    ]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        path + " at " + width,
      ).toBeLessThanOrEqual(width);
      if (width === 320) {
        const result = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
          .analyze();
        expect(
          result.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
          path,
        ).toEqual([]);
      }
    }
  }
});
for (const width of [390, 1440])
  test("hero composition at " + width, async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "Visual reference uses Chromium.");
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/en");
    await page.evaluate(async () => {
      await document.fonts.ready;
      await document.querySelector<HTMLImageElement>("main img")?.decode();
    });
    await expect(page.locator("main > section").first()).toHaveScreenshot(
      width === 390 && process.platform === "linux"
        ? "hero-frame-linux-390.png"
        : `hero-frame-${width}.png`,
      {
        maxDiffPixelRatio: 0.015,
      },
    );
  });
