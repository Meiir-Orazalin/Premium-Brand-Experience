import { expect, test } from "@playwright/test";

for (const width of [1440, 390]) {
  test(`returns the photo and restores the directory at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 820 });
    await page.route("https://tiles.openfreemap.org/**", (route) =>
      route.abort(),
    );
    const list = width === 390 ? "/en/locations?ref=preview" : "/en/locations";
    await page.goto(list);
    const card = page.locator("#branch-preview-window-room");
    const search = page.getByRole("searchbox");
    const map = page.getByRole("button", { name: "Close map" });
    await search.fill("window");
    await page.getByRole("button", { name: "Open map" }).click();
    await expect(page.getByText(/map could not load/)).toBeVisible();
    await card.scrollIntoViewIfNeeded();
    await card.evaluate((image: HTMLImageElement) => image.decode());
    const scroll = await page.evaluate(() => scrollY);
    const box = (await card.boundingBox())!;
    expect(scroll).toBeGreaterThan(0);

    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect(page).toHaveURL("/en/locations/window-room");
    const overlay = page.locator(".route-photo-transition");
    await expect(overlay).toHaveCount(0);

    const lead = page.locator("[data-route-photo]");
    await lead.evaluate((image: HTMLImageElement) => image.decode());
    const started = page.waitForFunction(
      () =>
        document.querySelector(".route-photo-transition")?.getAnimations()
          .length,
    );
    await page.goBack();
    await expect(page).toHaveURL(list);
    await started;
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(scroll);
    await expect(search).toHaveValue("window");
    await expect(map).toHaveAttribute("aria-expanded", "true");
    await expect(overlay).toHaveCount(0);

    const restored = (await card.boundingBox())!;
    expect(Math.abs(restored.y - box.y)).toBeLessThanOrEqual(1);

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goForward();
    await expect(page).toHaveURL("/en/locations/window-room");
    await page.getByRole("link", { name: "Back to spaces" }).press("Enter");
    await expect(page).toHaveURL(list);
    await expect(search).toHaveValue("window");
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(scroll);
    await expect(overlay).toHaveCount(0);
    await expect(
      page.getByRole("link", { name: "The window room" }),
    ).toBeFocused();
  });
}

test("the bottom link folds back into the card and a direct visit opens the directory at the top", async ({
  page,
}) => {
  await page.goto("/en/locations");
  const card = page.locator("#branch-preview-window-room");
  await card.scrollIntoViewIfNeeded();
  await card.evaluate((image: HTMLImageElement) => image.decode());
  await page.getByRole("link", { name: "The window room" }).click();
  await expect(page).toHaveURL("/en/locations/window-room");
  const overlay = page.locator(".route-photo-transition");
  await expect(overlay).toHaveCount(0);
  await page.getByRole("link", { name: "Back to spaces" }).click();
  await expect(page).toHaveURL("/en/locations");
  await expect(overlay.locator("img")).toHaveAttribute("src", /space.webp/);
  await expect(overlay).toHaveCount(0);

  await page.goto("/en/locations/window-room");
  await page.getByRole("link", { name: "Back to spaces" }).click();
  await expect(page).toHaveURL("/en/locations");
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(overlay).toHaveCount(0);
});
