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

for (const { width, height } of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
]) {
  test(`renders layered scenes and pinned coffee photography at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/en");
    await page.getByRole("button", { name: "Coffee", exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "A cup of quiet.",
    );
    const incoming = page.locator('[data-scene-layer="current"]');
    await expect(incoming).toHaveAttribute("data-reveal", "");
    await expect(incoming).toHaveCSS("animation-name", /photograph-reveal$/);
    await expect(incoming.locator("img")).toHaveCSS(
      "animation-name",
      /photograph-settle$/,
    );
    await expect(page.locator('[data-scene-layer="previous"] img')).toHaveCSS(
      "animation-name",
      /photograph-depart$/,
    );
    await expect(page.locator('[data-scene-layer="previous"]')).toHaveCount(1);
    await expect(page.locator('[data-scene-layer="previous"]')).toHaveCount(0);
    await page.getByRole("button", { name: "Spaces", exact: true }).click();
    await page.getByRole("button", { name: "Brand", exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "More than coffee.",
    );

    const stage = page.locator("[data-process-stage]");
    await page
      .getByRole("heading", { name: "The art of coffee" })
      .scrollIntoViewIfNeeded();
    await expect(stage).toBeVisible();
    await expect(stage).toHaveCSS("position", "sticky");
    const lastStep = page.locator("[data-process-step]").last();
    const photo = stage.locator('[data-step-photo="2"]');
    await expect(photo).toHaveCSS("opacity", "0");
    const progress = stage.locator("[data-process-progress]");
    const earlyProgress = await progress.evaluate(
      (el) => el.getBoundingClientRect().width,
    );
    await lastStep.evaluate((el) =>
      window.scrollBy(0, el.getBoundingClientRect().top - innerHeight * 0.6),
    );
    await expect(photo).toHaveCSS("opacity", "1");
    await expect
      .poll(() => progress.evaluate((el) => el.getBoundingClientRect().width))
      .toBeGreaterThan(earlyProgress);
    const secondStep = page.locator("[data-process-step]").nth(1);
    const secondPhoto = stage.locator('[data-step-photo="1"]');
    await secondStep.evaluate((el) =>
      window.scrollBy(0, el.getBoundingClientRect().top - innerHeight * 0.73),
    );
    await expect
      .poll(() => secondPhoto.evaluate((el) => getComputedStyle(el).clipPath))
      .toMatch(/^polygon/);
    const previousStep = page.locator("[data-process-step]").first();
    await previousStep.evaluate((el) =>
      window.scrollBy(0, el.getBoundingClientRect().top - innerHeight * 0.7),
    );
    await expect(photo).toHaveCSS("opacity", "0");

    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(stage).toBeHidden();
    for (const step of await page.locator("[data-process-step]").all()) {
      await expect(step.locator("img")).toBeVisible();
    }
    await expect(lastStep.getByRole("link")).toHaveAttribute(
      "href",
      "#signature-collection",
    );
  });
}

test("reveals a committed route and skips the curtain with reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/en");
  const curtain = page.locator(".page-curtain");
  await page.getByRole("link", { name: "Explore the story" }).click();
  await expect(page).toHaveURL(/\/en\/about$/);
  await expect
    .poll(() => curtain.evaluate((el) => el.getAnimations().length))
    .toBe(1);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect
    .poll(() => curtain.evaluate((el) => el.getAnimations().length))
    .toBe(0);
  await page.goBack();
  await expect(page).toHaveURL(/\/en$/);
  expect(await curtain.evaluate((el) => el.getAnimations().length)).toBe(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.locator("header").getByRole("link", { name: "RU" }).click();
  await expect(page).toHaveURL(/\/ru$/);
  await expect
    .poll(() => curtain.evaluate((el) => el.getAnimations().length))
    .toBe(1);
});

test("retains the matching copy and cancels a pending scene on reversal", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const requestGate = Promise.withResolvers<void>();
  await page.route("**/_next/image?**", async (route) => {
    const params = new URL(route.request().url()).searchParams;
    if (
      params.get("url") === "/media/hero-coffee.webp" &&
      Number(params.get("w")) >= 640
    )
      await requestGate.promise;
    await route.continue();
  });
  try {
    const keyWarnings: string[] = [];
    page.on("console", (message) => {
      if (
        message.type() === "error" &&
        /same key|duplicate key/i.test(message.text())
      )
        keyWarnings.push(message.text());
    });
    await page.goto("/en");
    const title = page.getByRole("heading", { level: 1 });
    const coffee = page.getByRole("button", { name: "Coffee", exact: true });
    await expect(async () => {
      if ((await coffee.getAttribute("aria-pressed")) !== "true")
        await coffee.click();
      await expect(coffee).toHaveAttribute("aria-pressed", "true", {
        timeout: 250,
      });
    }).toPass({ timeout: 5000 });
    await expect(page.locator('[data-scene-layer="current"]')).toHaveAttribute(
      "data-pending",
      "",
    );
    await expect(title).toHaveText("More than coffee.");
    await page.getByRole("button", { name: "Brand", exact: true }).click();
    await expect(page.locator("[data-scene-layer]")).toHaveCount(1);
    await expect(title).toHaveText("More than coffee.");
    expect(keyWarnings).toEqual([]);
  } finally {
    requestGate.resolve();
  }
});
