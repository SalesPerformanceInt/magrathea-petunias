import { expect, test } from "@playwright/test";

// TEST1-124: the Petunia Seed Packet says $1.15 on the shop page but the cart shows $1.14;
// the Basil Seed Packet says $2.30 on the page and $2.29 in the cart.
test("TEST1-124 seed packet keeps its shop page price in the cart", async ({ page }) => {
  await page.goto("/");

  const petunia = page.locator("li.card", { hasText: "Petunia Seed Packet" });
  const basil = page.locator("li.card", { hasText: "Basil Seed Packet" });

  await test.step("The shop page shows the Petunia Seed Packet at $1.15 and the Basil Seed Packet at $2.30", async () => {
    await expect(petunia.locator(".price")).toHaveText("$1.15");
    await expect(basil.locator(".price")).toHaveText("$2.30");
  });

  await test.step("Add the Petunia Seed Packet and the Basil Seed Packet to the cart", async () => {
    await expect(petunia.getByRole("button", { name: "Add to cart" })).toBeVisible();
    await petunia.getByRole("button", { name: "Add to cart" }).click();
    await expect(basil.getByRole("button", { name: "Add to cart" })).toBeVisible();
    await basil.getByRole("button", { name: "Add to cart" }).click();
  });

  const petuniaLine = page.locator("ul.lines li", { hasText: "Petunia Seed Packet" });
  const basilLine = page.locator("ul.lines li", { hasText: "Basil Seed Packet" });

  await test.step("The cart prices the Petunia Seed Packet at $1.15, as the shop page says", async () => {
    await expect(petuniaLine).toBeVisible();
    await petuniaLine.scrollIntoViewIfNeeded();
    await expect(petuniaLine.locator("span").last()).toHaveText("$1.15");
  });

  await test.step("The cart prices the Basil Seed Packet at $2.30, as the shop page says", async () => {
    await expect(basilLine).toBeVisible();
    await basilLine.scrollIntoViewIfNeeded();
    await expect(basilLine.locator("span").last()).toHaveText("$2.30");
  });
});
