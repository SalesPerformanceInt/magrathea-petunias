import { expect, test } from "@playwright/test";

// TEST1-199: a shopper typed "Petunia" (a phone capitalizes the first letter) into the search,
// and the shop said no products match, though it sells petunias.
test("TEST1-199: searching for Petunia finds the petunias the shop sells", async ({ page }) => {
  await test.step("Open the shop and wait for the catalog", async () => {
    await page.goto("/");
    await expect(page.locator("li.card").first()).toBeVisible();
  });

  const search = page.getByRole("searchbox", { name: "Search" });

  await test.step("Type Petunia into the search", async () => {
    await expect(search).toBeVisible();
    await search.fill("Petunia");
    await expect(page.getByText("Searching…")).toBeHidden();
  });

  await test.step("The search does not say no products match", async () => {
    const noMatch = page.getByText('No products match "Petunia".');
    await expect(noMatch).toBeHidden();
  });

  await test.step("The petunias are listed", async () => {
    const cards = page.locator("li.card strong");
    await cards.first().scrollIntoViewIfNeeded();
    await expect(cards).toHaveText(["Wave Petunia, Purple", "Trailing Petunia, Pink", "Petunia Seed Packet"]);
  });
});
