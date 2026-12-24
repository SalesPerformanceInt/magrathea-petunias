import { expect, test } from "@playwright/test";

// TEST1-219: the cart's banner promises free shipping on orders of $50 or more. A cart of a
// Fiddle Leaf Fig ($38.00) and a bag of potting mix ($12.00) comes to exactly $50.00, so its
// shipping should read "Free", not $6.95.
test("TEST1-219 an order of exactly $50 ships free", async ({ page }) => {
  await test.step("Open the shop", async () => {
    await page.goto("/");
    await expect(page.locator("li.card").first()).toBeVisible();
  });

  await test.step("Add a Fiddle Leaf Fig to the cart", async () => {
    const fig = page.locator("li.card", { hasText: "Fiddle Leaf Fig" });
    await expect(fig).toBeVisible();
    await expect(fig.locator(".price")).toHaveText("$38.00");
    await fig.getByRole("button", { name: "Add to cart" }).click();
    await expect(page.locator("ul.lines li", { hasText: "Fiddle Leaf Fig" })).toBeVisible();
  });

  await test.step("Add a bag of potting mix to the cart", async () => {
    const mix = page.locator("li.card", { hasText: "Potting Mix, 10 qt." });
    await expect(mix).toBeVisible();
    await expect(mix.locator(".price")).toHaveText("$12.00");
    await mix.getByRole("button", { name: "Add to cart" }).click();
    await expect(page.locator("ul.lines li", { hasText: "Potting Mix, 10 qt." })).toBeVisible();
  });

  const totals = page.locator("dl.totals");

  await test.step("The banner says free shipping on orders of $50 or more", async () => {
    const banner = page.locator("p.banner");
    await banner.scrollIntoViewIfNeeded();
    await expect(banner).toHaveText("Free shipping on orders of $50.00 or more.");
  });

  await test.step("The cart's subtotal is exactly $50.00", async () => {
    await expect(totals).toBeVisible();
    await totals.scrollIntoViewIfNeeded();
    await expect(totals.locator("dt:has-text('Subtotal') + dd")).toHaveText("$50.00");
  });

  await test.step("The cart's shipping is free, not $6.95", async () => {
    const shipping = totals.locator("dt:has-text('Shipping') + dd");
    await shipping.scrollIntoViewIfNeeded();
    await expect(shipping).toHaveText("Free");
  });
});
