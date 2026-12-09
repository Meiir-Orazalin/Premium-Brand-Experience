import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const width of [1440, 390]) {
  test(`opens and folds the drink photo at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 820 });
    await page.goto("/en/menu");
    const item = page.getByRole("article").filter({
      has: page.getByRole("heading", { name: "Cappuccino", exact: true }),
    });
    const source = item.locator("img");
    await source.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        source.evaluate((image: HTMLImageElement) => image.naturalWidth),
      )
      .toBeGreaterThan(0);
    const before = await page.evaluate(() => scrollY);
    const bounds = (await source.boundingBox())!;
    await page.mouse.click(
      bounds.x + bounds.width / 2,
      bounds.y + bounds.height / 2,
    );

    const dialog = page.getByRole("dialog", { name: "Cappuccino" });
    const flight = page.locator("[data-drink-flight]");
    await expect(dialog).toBeVisible();
    await expect(flight).toBeVisible();
    const openingZoom = await flight.locator("img").evaluate((image) => {
      const track = image.getAnimations()[0].effect as KeyframeEffect;
      const [, arrival, detail] = track.getKeyframes();
      return (
        new DOMMatrix(detail.transform as string).a /
        new DOMMatrix(arrival.transform as string).a
      );
    });
    expect(openingZoom).toBeCloseTo(2.35);
    await expect(flight).toBeHidden();
    const detail = dialog.locator("[data-drink-detail]");
    await expect(detail.locator("img")).toHaveAttribute("data-ready", "true");
    await expect(detail).toHaveCSS(
      "transform",
      "matrix(2.35, 0, 0, 2.35, 0, 0)",
    );
    await expect(
      dialog.getByText("A drawing on the surface, gone with the first sip."),
    ).toBeVisible();

    if (width === 1440) {
      const audit = await new AxeBuilder({ page })
        .include("dialog")
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(audit.violations).toEqual([]);
    }

    await dialog.getByRole("button", { name: "Close drink details" }).click();
    await expect(flight).toBeVisible();
    const closingZoom = await flight.locator("img").evaluate((image) => {
      const track = image.getAnimations()[0].effect as KeyframeEffect;
      const [detail, arrival] = track.getKeyframes();
      return (
        new DOMMatrix(detail.transform as string).a /
        new DOMMatrix(arrival.transform as string).a
      );
    });
    expect(closingZoom).toBeCloseTo(2.35);
    await expect(dialog).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(before);
    await expect(item.locator("summary")).toBeFocused();
  });
}

test("quick Escape and reduced motion preserve access to the same menu card", async ({
  page,
}) => {
  await page.goto("/en/menu");
  const trigger = page.getByLabel("Details · Espresso", { exact: true });
  const dialog = page.getByRole("dialog", { name: "Espresso" });

  // Hold the opening at a known point even when the optional photo is delayed.
  await page.evaluate(() => {
    const observer = new MutationObserver(() => {
      const animations = document
        .querySelector("dialog[open]")
        ?.getAnimations({ subtree: true });
      if (!animations?.length) return;
      observer.disconnect();
      for (const animation of animations) {
        animation.pause();
        animation.currentTime = 160;
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  });
  await trigger.press("Enter");
  await expect(dialog).toBeVisible();
  expect(
    await dialog.evaluate((node) =>
      node
        .getAnimations({ subtree: true })
        .some((track) => track.playState === "paused"),
    ),
  ).toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();

  await page.emulateMedia({ reducedMotion: "reduce" });
  await trigger.press("Space");
  await expect(dialog).toBeVisible();
  await expect(page.locator("[data-drink-flight]")).toBeHidden();
  await dialog
    .getByRole("button", { name: "Close drink details" })
    .press("Enter");
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test("keeps the close control in reach after reading a long description", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 420 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/menu");
  await page.getByLabel("Details · Espresso", { exact: true }).press("Enter");
  const dialog = page.getByRole("dialog", { name: "Espresso" });
  const copy = dialog.locator("[data-drink-copy] p");
  await copy.evaluate((p) => {
    p.textContent = (p.textContent + " ").repeat(80);
    p.scrollIntoView({ block: "end" });
  });
  const close = dialog.getByRole("button", { name: "Close drink details" });
  await expect(close).toBeInViewport();
  await close.click();
  await expect(dialog).toHaveCount(0);
});

test("uses the card photo for the close-up when the sharper request fails", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 820 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/menu");
  const item = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: "Cappuccino", exact: true }),
  });
  const photo = item.locator("img");
  await photo.scrollIntoViewIfNeeded();
  await expect
    .poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);
  const preview = await photo.evaluate(
    (img: HTMLImageElement) => img.currentSrc,
  );
  let failed = false;
  await page.route("**/_next/image?**", async (route) => {
    const url = route.request().url();
    if (url.includes("menu-cappuccino.webp") && url !== preview) {
      failed = true;
      await route.abort();
    } else {
      await route.continue();
    }
  });

  await item.locator("summary").click();
  const dialog = page.getByRole("dialog", { name: "Cappuccino" });
  const detail = dialog.locator("[data-drink-detail]");
  await expect.poll(() => failed).toBe(true);
  await expect(detail).toHaveCSS("background-image", /menu-cappuccino.webp/);
  await expect(detail).toHaveCSS("transform", "matrix(2.35, 0, 0, 2.35, 0, 0)");
  await expect(detail.locator("img")).not.toHaveAttribute("data-ready");
  await dialog.getByRole("button", { name: "Close drink details" }).click();
  await expect(dialog).toHaveCount(0);
});
