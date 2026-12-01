import { expect, test } from "@playwright/test";
test("fixture builds expose a disconnected Studio and keep draft and webhook access closed", async ({
  page,
  request,
}) => {
  await page.goto("/studio");
  await expect(
    page.getByRole("heading", { name: "%M% Editorial Studio" }),
  ).toBeVisible();
  expect(
    await page.locator('meta[name="robots"]').getAttribute("content"),
  ).toContain("noindex");
  const preview = await request.get("/api/draft/enable");
  expect(preview.status()).toBe(503);
  expect(preview.headers()["set-cookie"]).toBeUndefined();
  expect((await request.post("/api/revalidate")).status()).toBe(503);
  expect(
    (
      await request.post("/api/draft/disable", {
        headers: { origin: "https://example.invalid" },
      })
    ).status(),
  ).toBe(403);
});
