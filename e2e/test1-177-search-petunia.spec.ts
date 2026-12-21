import { expect, test } from "@playwright/test";

test("TEST1-177: searching for Petunia finds the petunias", async ({ page }) => {
  await test.step("Open the shop", async () => {
    await page.goto("/");
    await expect(page.locator("li.card").first()).toBeVisible();
    await expect(page.getByRole("searchbox", { name: "Search" })).toBeVisible();
  });

  await test.step("Type Petunia into the search", async () => {
    await page.getByRole("searchbox", { name: "Search" }).fill("Petunia");
  });

  await test.step("The petunias are listed", async () => {
    const cards = page.locator("li.card strong");
    await expect(cards).toHaveText(["Wave Petunia, Purple", "Trailing Petunia, Pink", "Petunia Seed Packet"]);
    await cards.first().scrollIntoViewIfNeeded();
  });
});
