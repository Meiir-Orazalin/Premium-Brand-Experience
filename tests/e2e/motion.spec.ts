import { expect, test } from "@playwright/test";
test("cleans up optional scroll and split headings through navigation and preference changes", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/en");
  const story = page.getByRole("heading", { name: "Time for coffee" });
  await story.scrollIntoViewIfNeeded();
  await expect(page.locator("html")).toHaveClass(/lenis/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).not.toHaveClass(/lenis/);
  await expect(story).toBeVisible();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator("html")).toHaveClass(/lenis/);
  await page
    .getByRole("link", { name: "Read our philosophy", exact: true })
    .click();
  await expect(page).toHaveURL(/\/en\/about$/);
  await expect(page.locator("html")).not.toHaveClass(/lenis/);
  await page.goBack();
  await expect(page).toHaveURL(/\/en$/);
  await page.goForward();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Time for coffee",
  );
});
test("keeps the last destination during rapid navigation", async ({ page }) => {
  await page.goto("/en/journal");
  const categories = page.getByRole("navigation", { name: "Categories" });
  await categories.evaluate((nav) => {
    nav.querySelector<HTMLAnchorElement>('a[href$="category=ritual"]')!.click();
    nav.querySelector<HTMLAnchorElement>('a[href$="category=design"]')!.click();
  });
  await expect(page).toHaveURL(/category=design$/);
  await expect(page.getByRole("article")).toHaveCount(1);
  await expect(page.getByRole("article").getByRole("heading")).toHaveText(
    "Window light",
  );
});
