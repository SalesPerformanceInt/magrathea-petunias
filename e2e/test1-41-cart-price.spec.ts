import { expect, test } from "@playwright/test";

// TEST1-41: the cart line price must match the price shown on the shop page.
// The Petunia Seed Packet shows $1.15 on the page but $1.14 in the cart, and the
// Basil Seed Packet shows $2.30 on the page but $2.29 in the cart.
test("TEST1-41 the cart shows the same price as the shop page for seed packets", async ({ page }) => {
  await page.goto("/");

  // Petunia Seed Packet: page shows $1.15, cart line should show $1.15.
  const petunia = page.locator("li.card", { hasText: "Petunia Seed Packet" });
  await expect(petunia).toBeVisible();
  await expect(petunia.locator(".price")).toHaveText("$1.15");
  await petunia.getByRole("button", { name: "Add to cart" }).click();
  const petuniaLine = page.locator("ul.lines li", { hasText: "Petunia Seed Packet" });
  await expect(petuniaLine).toBeVisible();
  await expect(petuniaLine).toContainText("$1.15");

  // Basil Seed Packet: page shows $2.30, cart line should show $2.30.
  const basil = page.locator("li.card", { hasText: "Basil Seed Packet" });
  await expect(basil).toBeVisible();
  await expect(basil.locator(".price")).toHaveText("$2.30");
  await basil.getByRole("button", { name: "Add to cart" }).click();
  const basilLine = page.locator("ul.lines li", { hasText: "Basil Seed Packet" });
  await expect(basilLine).toBeVisible();
  await expect(basilLine).toContainText("$2.30");

  // A price not affected by the rounding: Trailing Petunia, Pink at $12.50.
  const trailing = page.locator("li.card", { hasText: "Trailing Petunia, Pink" });
  await expect(trailing).toBeVisible();
  await expect(trailing.locator(".price")).toHaveText("$12.50");
  await trailing.getByRole("button", { name: "Add to cart" }).click();
  const trailingLine = page.locator("ul.lines li", { hasText: "Trailing Petunia, Pink" });
  await expect(trailingLine).toBeVisible();
  await expect(trailingLine).toContainText("$12.50");
});
