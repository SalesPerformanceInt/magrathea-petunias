import { expect, test } from "@playwright/test";

// TEST1-93: typing "Petunia" into the search says no products match,
// though the shop sells petunias.
test("TEST1-93: searching for Petunia finds the petunia products", async ({ page }) => {
  await test.step("Open the shop", async () => {
    await page.goto("/");
    await expect(page.locator("li.card").first()).toBeVisible();
  });

  const search = page.getByLabel("Search");

  await test.step("Type Petunia into the search", async () => {
    await expect(search).toBeVisible();
    await search.fill("Petunia");
    await expect(page.getByText("Searching…")).not.toBeVisible();
  });

  await test.step("The petunia products are listed, not \"No products match\"", async () => {
    const firstMatch = page.locator("li.card", { hasText: "Wave Petunia, Purple" });
    await firstMatch.scrollIntoViewIfNeeded().catch(() => {});
    await expect(firstMatch).toBeVisible();
    await expect(page.getByText('No products match "Petunia".')).not.toBeVisible();
  });
});
