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

test("shows the wide shot and two interior details on a narrow screen", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/ru/locations/window-room");
  await expect(
    page.getByRole("region", { name: "Информация для визита" }),
  ).toHaveCount(0);
  const gallery = page.getByRole("region", { name: "Детали интерьера" });
  await expect(
    gallery.getByText("Демонстрационное пространство"),
  ).toBeVisible();
  const figures = [
    page.locator("main header figure img"),
    gallery.getByRole("img", { name: "Зимний свет на столике у окна" }),
    gallery.getByRole("img", {
      name: "Тёмное дерево и камень у барной стойки",
    }),
  ];
  for (const photo of figures) {
    await photo.scrollIntoViewIfNeeded();
    await photo.evaluate((element: HTMLImageElement) => element.decode());
  }
  const [wide, window, counter] = await Promise.all(
    figures.map((photo) => photo.boundingBox()),
  );
  expect(wide!.y + wide!.height).toBeLessThan(window!.y);
  expect(window!.y + window!.height).toBeLessThan(counter!.y);
});

for (const width of [1440, 390]) {
  test(`unfolds the selected branch photo at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/en/locations");
    const link = page.getByRole("link", { name: "The window room" });
    const photo = page.locator("#branch-preview-window-room");
    await photo.scrollIntoViewIfNeeded();
    await photo.evaluate((el: HTMLImageElement) => el.decode());
    const box = (await photo.boundingBox())!;
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect(page).toHaveURL("/en/locations/window-room");
    const flyingPhoto = page.locator(".branch-photo-transition");
    await expect(flyingPhoto.locator("img")).toHaveAttribute(
      "src",
      /space.webp/,
    );
    await expect(flyingPhoto).toHaveCount(0);
    await expect(page.locator("[data-branch-lead]")).toHaveCSS("opacity", "1");
    await page.goBack();
    await expect(link).toBeVisible();

    await page.emulateMedia({ reducedMotion: "reduce" });
    await link.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL("/en/locations/window-room");
    await expect(flyingPhoto).toHaveCount(0);
    await expect(page.locator("[data-branch-lead]")).toHaveCSS("opacity", "1");
  });
}

test("keeps the decoded card photo while the wider image loads", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/en/locations");
  const card = page.locator("#branch-preview-window-room");
  await card.scrollIntoViewIfNeeded();
  await card.evaluate((el: HTMLImageElement) => el.decode());
  const previewURL = await card.evaluate(
    (el: HTMLImageElement) => el.currentSrc,
  );
  let release!: () => void;
  const released = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route("**/_next/image?**", async (route) => {
    const url = route.request().url();
    if (url.includes("space.webp") && url !== previewURL) await released;
    await route.continue();
  });

  try {
    await page.getByRole("link", { name: "The window room" }).click();
    const lead = page.locator("[data-branch-lead]");
    await expect(lead).toBeAttached();
    const figure = lead.locator("..");
    await expect(figure).toHaveCSS("background-image", /space.webp/);
    await expect(page.locator(".branch-photo-transition")).toHaveCount(0);
    await expect(figure).toHaveCSS("background-image", /space.webp/);
    release();
    await lead.evaluate((el: HTMLImageElement) => el.decode());
    await expect(figure).toHaveCSS("background-image", "none");
  } finally {
    release();
  }
});
