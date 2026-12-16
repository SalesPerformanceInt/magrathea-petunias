import { expect, test } from "@playwright/test";

// TEST1-142: "I typed Petunia into the search on my phone and it says no products match.
// I know you sell them, I bought one last month."
test("TEST1-142 searching for Petunia finds the petunia products", async ({ page }) => {
  await test.step("Open the shop", async () => {
    await page.goto("/");
    await expect(page.getByRole("searchbox", { name: "Search" })).toBeVisible();
    // Let the catalog finish loading before typing, as the reporter did.
    await expect(page.locator("li.card", { hasText: "Wave Petunia, Purple" })).toBeVisible();
    await expect(page.getByText("Searching…")).toBeHidden();
  });

  await test.step('Type "Petunia" into the search', async () => {
    const search = page.getByRole("searchbox", { name: "Search" });
    await search.fill("Petunia");
  });

  await test.step("The petunia products the shop sells are listed", async () => {
    // Wait for the search to apply: products that are not petunias leave the list.
    await expect(page.locator("li.card", { hasText: "Sweet Basil" })).toBeHidden();
    await expect(page.locator("li.card", { hasText: "Wave Petunia, Purple" })).toBeVisible();
    await expect(page.locator("li.card", { hasText: "Trailing Petunia, Pink" })).toBeVisible();
    await expect(page.locator("li.card", { hasText: "Petunia Seed Packet" })).toBeVisible();
  });
});
