import { expect, test } from "@playwright/test";
test("filters the journal and reads localized rich text", async ({ page }) => {
  await page.goto("/en/journal");
  await page.getByRole("link", { name: "Design", exact: true }).click();
  await expect(page.getByRole("article")).toHaveCount(1);
  await page
    .getByRole("link")
    .filter({ has: page.getByRole("heading", { name: "Window light" }) })
    .click();
  await expect(
    page.getByRole("heading", { name: "A trace of light" }),
  ).toBeVisible();
  await expect(page.locator("time")).toHaveAttribute("datetime", "2026-11-20");
  await page.locator("header").getByRole("link", { name: "KK" }).click();
  await expect(page.getByRole("heading", { name: "Жарық ізі" })).toBeVisible();
});
test("handles an empty edition, unavailable contact data and an unknown page", async ({
  page,
}) => {
  await page.goto("/en/journal?category=absent");
  await expect(page.getByRole("status")).toHaveText(
    "No stories in this category yet.",
  );
  await page.goto("/en/contact");
  await expect(
    page.getByText("Verified contact details will appear here once supplied."),
  ).toBeVisible();
  const missing = await page.goto("/en/missing-page");
  expect(missing?.status()).toBe(404);
  await expect(page).toHaveTitle(/Page not found/);
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Return home" }).click();
  await expect(page).toHaveURL(/\/en$/);
});

for (const width of [1440, 390]) {
  test(`reveals the article and restores its filtered journal card at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 820 });
    await page.goto("/en/journal");
    const design = page.getByRole("link", { name: "Design", exact: true });
    await design.click();
    await expect(page).toHaveURL("/en/journal?category=design");
    await expect(design).toHaveAttribute("aria-current", "page");

    const cover = page.locator("#journal-preview-window-light");
    await cover.evaluate((image) => {
      window.scrollBy(
        0,
        image.getBoundingClientRect().top - innerHeight * 0.28,
      );
    });
    await expect
      .poll(() =>
        cover.evaluate((image: HTMLImageElement) => image.naturalWidth),
      )
      .toBeGreaterThan(0);
    const card = (await cover.boundingBox())!;
    const listScroll = await page.evaluate(() => scrollY);
    expect(listScroll).toBeGreaterThan(0);
    const flight = page.locator(".route-photo-transition");
    await page.mouse.click(card.x + card.width / 2, card.y + card.height / 2);
    await expect(page).toHaveURL("/en/journal/window-light");
    await expect(
      page.getByRole("link", { name: "Back to journal" }),
    ).toHaveAttribute("href", "/en/journal?category=design");
    await expect(flight.locator("img")).toHaveAttribute("src", /space.webp/);
    await expect(flight).toHaveCount(0);
    const hero = page.locator("[data-route-photo]");
    await expect
      .poll(() =>
        hero.evaluate((image: HTMLImageElement) => image.naturalWidth),
      )
      .toBeGreaterThan(0);

    await page.goBack();
    await expect(page).toHaveURL("/en/journal?category=design");
    await expect(flight.locator("img")).toHaveAttribute("src", /space.webp/);
    await expect(flight).toHaveCount(0);
    await expect(design).toHaveAttribute("aria-current", "page");
    expect(await page.evaluate(() => scrollY)).toBe(listScroll);
    expect(
      Math.abs((await cover.boundingBox())!.y - card.y),
    ).toBeLessThanOrEqual(1);
    await expect(page.getByRole("article").getByRole("link")).toBeFocused();

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goForward();
    await expect(page).toHaveURL("/en/journal/window-light");
    await page.getByRole("link", { name: "Back to journal" }).press("Enter");
    await expect(page).toHaveURL("/en/journal?category=design");
    await expect(design).toHaveAttribute("aria-current", "page");
    expect(await page.evaluate(() => scrollY)).toBe(listScroll);
    await expect(flight).toHaveCount(0);
  });
}

test("supports an animated return link and a direct article visit", async ({
  page,
}) => {
  await page.goto("/en/journal?category=ritual");
  const cover = page.locator("#journal-preview-first-pour");
  await cover.scrollIntoViewIfNeeded();
  await expect
    .poll(() => cover.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  await page.getByRole("article").getByRole("link").click();
  const flight = page.locator(".route-photo-transition");
  await expect(page).toHaveURL("/en/journal/first-pour");
  await expect(flight).toHaveCount(0);
  await page.getByRole("link", { name: "Back to journal" }).click();
  await expect(page).toHaveURL("/en/journal?category=ritual");
  await expect(flight.locator("img")).toHaveAttribute("src", /espresso-study/);
  await expect(flight).toHaveCount(0);

  await page.goto("/en/journal/first-pour");
  await page.getByRole("link", { name: "Back to journal" }).click();
  await expect(page).toHaveURL("/en/journal");
  await expect(
    page.getByRole("link", { name: "All", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(flight).toHaveCount(0);
});
