import { expect, test } from "@playwright/test";

// TEST1-36: the cart line price must match the price shown on the shop page.
// The card reports the Petunia Seed Packet ($1.15 on the page) showing $1.14
// in the cart, and the Basil Seed Packet ($2.30) showing $2.29.
test("TEST1-36 seed packet cart price matches the shop page price", async ({ page }) => {
  await page.goto("/");

  // Petunia Seed Packet: page shows $1.15.
  const petunia = page.locator("li.card", { hasText: "Petunia Seed Packet" });
  await expect(petunia).toBeVisible();
  await expect(petunia.locator(".price")).toHaveText("$1.15");
  await petunia.getByRole("button", { name: "Add to cart" }).click();

  const petuniaLine = page.locator("ul.lines li", { hasText: "Petunia Seed Packet" });
  await expect(petuniaLine).toBeVisible();
  await expect(petuniaLine.locator("span").last()).toHaveText("$1.15");

  // Basil Seed Packet: page shows $2.30.
  const basil = page.locator("li.card", { hasText: "Basil Seed Packet" });
  await expect(basil).toBeVisible();
  await expect(basil.locator(".price")).toHaveText("$2.30");
  await basil.getByRole("button", { name: "Add to cart" }).click();

  const basilLine = page.locator("ul.lines li", { hasText: "Basil Seed Packet" });
  await expect(basilLine).toBeVisible();
  await expect(basilLine.locator("span").last()).toHaveText("$2.30");
});
