import { expect, test } from "@playwright/test";

// TEST1-117: "I typed Petunia into the search on my phone and it says no products match.
// I know you sell them, I bought one last month."
test("TEST1-117 searching for 'Petunia' finds the petunias the shop sells", async ({ page }) => {
  await test.step("Open the shop", async () => {
    await page.goto("/");
    await expect(page.getByLabel("Search")).toBeVisible();
    await expect(page.locator("li.card").first()).toBeVisible();
  });

  await test.step("Type Petunia into the search", async () => {
    await page.getByLabel("Search").fill("Petunia");
    await expect(page.getByText("Searching…")).not.toBeVisible();
  });

  await test.step("The petunia products are listed, not 'no products match'", async () => {
    const noMatch = page.getByText('No products match "Petunia".');
    await noMatch.or(page.locator("li.card").first()).first().scrollIntoViewIfNeeded();
    await expect(noMatch).not.toBeVisible();
    await expect(page.locator("li.card", { hasText: "Petunia" }).first()).toBeVisible();
  });
});
