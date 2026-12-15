import { expect, test } from "@playwright/test";

// TEST1-89: the Petunia Seed Packet says $1.15 on the shop page but the cart charges $1.14,
// and the Basil Seed Packet says $2.30 on the page but $2.29 in the cart. The cart should
// charge the price the shop page shows.
test("TEST1-89: the cart charges the seed packets' shop page prices", async ({ page }) => {
  const petuniaCard = (p: typeof page) => p.locator("li.card", { hasText: "Petunia Seed Packet" });
  const basilCard = (p: typeof page) => p.locator("li.card", { hasText: "Basil Seed Packet" });

  await test.step("Open the shop: the Petunia Seed Packet says $1.15 and the Basil Seed Packet says $2.30", async () => {
    await page.goto("/");
    await expect(petuniaCard(page)).toBeVisible();
    await expect(petuniaCard(page).locator(".price")).toHaveText("$1.15");
    await expect(basilCard(page)).toBeVisible();
    await expect(basilCard(page).locator(".price")).toHaveText("$2.30");
  });

  await test.step("Add both seed packets to the cart", async () => {
    await expect(petuniaCard(page).getByRole("button", { name: "Add to cart" })).toBeVisible();
    await petuniaCard(page).getByRole("button", { name: "Add to cart" }).click();
    await expect(basilCard(page).getByRole("button", { name: "Add to cart" })).toBeVisible();
    await basilCard(page).getByRole("button", { name: "Add to cart" }).click();
  });

  await test.step("The cart charges $1.15 for the Petunia Seed Packet, as the page says", async () => {
    const line = page.locator("ul.lines li", { hasText: "Petunia Seed Packet" });
    await expect(line).toBeVisible();
    await line.scrollIntoViewIfNeeded();
    await expect(line).toContainText("$1.15");
  });

  await test.step("The cart charges $2.30 for the Basil Seed Packet, as the page says", async () => {
    const line = page.locator("ul.lines li", { hasText: "Basil Seed Packet" });
    await expect(line).toBeVisible();
    await line.scrollIntoViewIfNeeded();
    await expect(line).toContainText("$2.30");
  });
});
