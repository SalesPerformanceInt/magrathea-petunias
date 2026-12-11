import { expect, test } from "@playwright/test";

// TEST1-48: the banner says free shipping on orders of $50 or more, but a cart of exactly
// $50.00 (Fiddle Leaf Fig $38.00 + Potting Mix $12.00) is still charged $6.95 shipping.
test("TEST1-48 a $50.00 cart ships free", async ({ page }) => {
  await test.step("Open the shop, which promises free shipping on orders of $50 or more", async () => {
    await page.goto("/");
    const banner = page.locator("p.banner");
    await expect(banner).toBeVisible();
    await expect(banner).toContainText("Free shipping on orders of $50.00 or more");
  });

  await test.step("Add the Fiddle Leaf Fig to the cart", async () => {
    const figCard = page.locator("li.card", { hasText: "Fiddle Leaf Fig" });
    await expect(figCard).toBeVisible();
    await figCard.getByRole("button", { name: "Add to cart" }).click();
    await expect(page.locator("ul.lines li", { hasText: "Fiddle Leaf Fig" })).toBeVisible();
  });

  await test.step("Add the bag of potting mix to the cart", async () => {
    const mixCard = page.locator("li.card", { hasText: "Potting Mix, 10 qt." });
    await expect(mixCard).toBeVisible();
    await mixCard.getByRole("button", { name: "Add to cart" }).click();
    await expect(page.locator("ul.lines li", { hasText: "Potting Mix, 10 qt." })).toBeVisible();
  });

  await test.step("The cart's subtotal is exactly $50.00", async () => {
    const subtotal = page.locator("dl.totals dd").first();
    await subtotal.scrollIntoViewIfNeeded();
    await expect(subtotal).toHaveText("$50.00");
  });

  await test.step("The cart's shipping is free", async () => {
    const shipping = page.locator("dl.totals dd").nth(1);
    await shipping.scrollIntoViewIfNeeded();
    await expect(shipping).toHaveText("Free");
  });
});
