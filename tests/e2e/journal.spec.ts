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
