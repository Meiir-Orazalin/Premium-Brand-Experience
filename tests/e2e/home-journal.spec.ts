import { expect, test } from "@playwright/test";

for (const width of [1440, 390]) {
  test(`opens and returns to a homepage journal preview at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 820 });
    await page.goto("/en");
    const image = page.locator("#home-journal-preview-window-light");
    const preview = page.getByRole("link", { name: "Window light" });
    await image.evaluate((photo) => {
      window.scrollBy(0, photo.getBoundingClientRect().top - innerHeight * 0.3);
    });
    await expect
      .poll(() =>
        image.evaluate((photo: HTMLImageElement) => photo.naturalWidth),
      )
      .toBeGreaterThan(0);

    const original = (await image.boundingBox())!;
    const scroll = await page.evaluate(() => scrollY);
    await page.mouse.click(
      original.x + original.width / 2,
      original.y + original.height / 2,
    );

    const flight = page.locator(".route-photo-transition");
    await expect(page).toHaveURL("/en/journal/window-light");
    await expect(flight.locator("img")).toHaveAttribute("src", /space.webp/);
    await expect(flight).toHaveCount(0);
    await expect(
      page.locator("main").getByRole("link", { name: "Return home" }).first(),
    ).toHaveAttribute("href", "/en");
    await expect
      .poll(() =>
        page
          .locator("[data-route-photo]")
          .evaluate((photo: HTMLImageElement) => photo.naturalWidth),
      )
      .toBeGreaterThan(0);

    // Observe insertion before Back so the test cannot miss a short flight.
    await page.evaluate(() => {
      const observer = new MutationObserver((records) => {
        for (const record of records) {
          for (const node of record.addedNodes) {
            if (
              !(node instanceof HTMLElement) ||
              !node.matches(".route-photo-transition")
            )
              continue;
            document.documentElement.dataset.returnFlight =
              node.querySelector("img")?.src ?? "";
            observer.disconnect();
            return;
          }
        }
      });
      observer.observe(document.body, { childList: true });
    });
    await page.goBack();
    await expect(page).toHaveURL("/en");
    await expect(page.locator("html")).toHaveAttribute(
      "data-return-flight",
      /space.webp/,
    );
    await expect(flight).toHaveCount(0);
    await expect(preview).toBeFocused();
    await expect
      .poll(async () => Math.abs((await page.evaluate(() => scrollY)) - scroll))
      .toBeLessThanOrEqual(1);
    expect(
      Math.abs((await image.boundingBox())!.y - original.y),
    ).toBeLessThanOrEqual(1);

    await page.goForward();
    await expect(page).toHaveURL("/en/journal/window-light");
    await page
      .locator("main > div")
      .getByRole("link", { name: "Return home" })
      .press("Enter");
    await expect(page).toHaveURL("/en");
    await expect(flight.locator("img")).toHaveAttribute("src", /space.webp/);
    await expect(flight).toHaveCount(0);
    await expect
      .poll(async () => Math.abs((await page.evaluate(() => scrollY)) - scroll))
      .toBeLessThanOrEqual(1);
  });
}

test("reduced motion preserves the preview position after homepage content reflows", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 820 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  const product = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: "Cappuccino", exact: true }),
  });
  await product.locator("summary").click();
  await expect(product.locator("details")).toHaveAttribute("open", "");

  const image = page.locator("#home-journal-preview-window-light");
  await image.evaluate((photo) => {
    window.scrollBy(0, photo.getBoundingClientRect().top - innerHeight * 0.3);
  });
  const original = (await image.boundingBox())!;
  await page.mouse.click(
    original.x + original.width / 2,
    original.y + original.height / 2,
  );
  await expect(page).toHaveURL("/en/journal/window-light");
  await page
    .locator("main header")
    .getByRole("link", { name: "Return home" })
    .click();
  await expect(page).toHaveURL("/en");
  await expect(page.locator(".route-photo-transition")).toHaveCount(0);
  expect(
    Math.abs((await image.boundingBox())!.y - original.y),
  ).toBeLessThanOrEqual(1);
});

test("each article keeps its original return link in browser history", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  await page.getByRole("link", { name: "Window light" }).click();
  await expect(page).toHaveURL("/en/journal/window-light");
  await page
    .locator("main header")
    .getByRole("link", { name: "Return home" })
    .click();
  await expect(page).toHaveURL("/en");
  await page.getByRole("link", { name: "Before the first sip" }).click();
  await expect(page).toHaveURL("/en/journal/first-pour");

  await page.goBack();
  await expect(page).toHaveURL("/en");
  await page.goBack();
  await expect(page).toHaveURL("/en/journal/window-light");
  const back = page
    .locator("main header")
    .getByRole("link", { name: "Return home" });
  await expect(back).toHaveAttribute("href", "/en");
  await back.click();
  await expect(page).toHaveURL("/en");
  await expect(page.getByRole("link", { name: "Window light" })).toBeFocused();
});

test("keeps the returning preview visible after the viewport shrinks", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  const image = page.locator("#home-journal-preview-window-light");
  await image.evaluate((photo) => {
    window.scrollBy(0, photo.getBoundingClientRect().top - 625);
  });
  const original = (await image.boundingBox())!;
  expect(original.y).toBeGreaterThan(420);
  await page.mouse.click(original.x + original.width / 2, original.y + 25);
  await expect(page).toHaveURL("/en/journal/window-light");
  await page.setViewportSize({ width: 1440, height: 420 });
  await page.goBack();
  await expect(page).toHaveURL("/en");
  await expect(image).toBeInViewport();
});
