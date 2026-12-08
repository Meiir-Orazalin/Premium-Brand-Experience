import { test, expect } from "@playwright/test";
test("catalog selection and details work with keyboard in every locale", async ({
  page,
}) => {
  for (const [locale, milk, product] of [
    ["ru", "С молоком", "Капучино"],
    ["kk", "Сүтті кофе", "Капучино"],
    ["en", "Milk coffee", "Cappuccino"],
  ]) {
    await page.goto("/" + locale + "/menu");
    await expect(page).toHaveTitle(/.+ · %M%/);
    const feature = page.locator("[data-menu-feature]");
    await expect(feature).toHaveCount(1);
    await expect(feature.locator("img")).toHaveAttribute(
      "src",
      /menu-espresso/,
    );
    const filter = page.getByRole("button", { name: milk, exact: true });
    await filter.focus();
    await page.keyboard.press("Enter");
    await expect(filter).toHaveAttribute("aria-pressed", "true");
    await expect(feature).toHaveCount(0);
    const items = page.getByRole("article");
    await expect(items).toHaveCount(3);
    await expect(
      items.getByRole("heading", { name: /flat white|флэт уайт/i }),
    ).toBeVisible();
    await expect(
      items.getByRole("heading", { name: /cortado|кортадо/i }),
    ).toBeVisible();
    const item = items.filter({
      has: page.getByRole("heading", { name: product, exact: true }),
    });
    await expect(item.getByRole("heading")).toHaveText(product);
    const summary = item.locator("summary");
    await summary.focus();
    await page.keyboard.press("Space");
    const dialog = page.getByRole("dialog", { name: product });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(summary).toBeFocused();
  }
});
