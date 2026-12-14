import { expect, test } from "@playwright/test";

// TEST1-78: typing "Petunia" (capitalized, as a phone keyboard types it) into the
// search says no products match, although the shop sells petunias.
test("TEST1-78: searching for Petunia finds the petunias", async ({ page }) => {
  await test.step("Open the shop", async () => {
    await page.goto("/");
    await expect(page.locator("li.card").first()).toBeVisible();
  });

  const search = page.getByRole("searchbox", { name: "Search" });

  await test.step('Type "Petunia" into the search', async () => {
    await expect(search).toBeVisible();
    await search.fill("Petunia");
    // The shop shows "Searching…" while it looks; wait for the search to finish
    // so the list shows the answer, not the previous results.
    await expect(page.getByText("Searching…")).toBeVisible();
    await expect(page.getByText("Searching…")).toBeHidden();
  });

  await test.step("The petunias are listed, not \"no products match\"", async () => {
    const wavePetunia = page.locator("li.card", { hasText: "Wave Petunia, Purple" });
    await wavePetunia.scrollIntoViewIfNeeded().catch(() => {});
    await expect(wavePetunia).toBeVisible();
    await expect(page.locator("li.card", { hasText: "Trailing Petunia, Pink" })).toBeVisible();
    await expect(page.locator("li.card", { hasText: "Petunia Seed Packet" })).toBeVisible();
    await expect(page.getByText("No products match")).not.toBeVisible();
  });
});
