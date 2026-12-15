import { expect, test } from "@playwright/test";

// TEST1-114: a cart of a Fiddle Leaf Fig ($38.00) and a Potting Mix, 10 qt. ($12.00) is
// exactly $50.00, and the banner says free shipping on orders of $50 or more. The cart
// should show free shipping, not a $6.95 charge.
test("TEST1-114 a $50.00 cart gets free shipping", async ({ page }) => {
  await test.step("Open the shop", async () => {
    await page.goto("/");
    await expect(page.locator("p.banner")).toContainText("Free shipping on orders of $50.00 or more");
  });

  await test.step("Add the Fiddle Leaf Fig and the Potting Mix to the cart", async () => {
    const fig = page.locator("li.card", { hasText: "Fiddle Leaf Fig" });
    await expect(fig).toBeVisible();
    await fig.getByRole("button", { name: "Add to cart" }).click();

    const mix = page.locator("li.card", { hasText: "Potting Mix, 10 qt." });
    await expect(mix).toBeVisible();
    await mix.getByRole("button", { name: "Add to cart" }).click();

    await expect(page.locator("ul.lines li", { hasText: "Fiddle Leaf Fig" })).toBeVisible();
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
