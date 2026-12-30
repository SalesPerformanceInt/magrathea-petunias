import { expect, test } from "@playwright/test";

// TEST1-226: the banner promises free shipping on orders of $50 or more. A Fiddle Leaf Fig
// ($38.00) and a bag of potting mix ($12.00) make exactly $50.00, so shipping should be free.
test("TEST1-226: a $50.00 cart (Fiddle Leaf Fig + potting mix) ships free", async ({ page }) => {
  await test.step("Open the shop", async () => {
    await page.goto("/");
    await expect(page.locator("li.card").first()).toBeVisible();
  });

  const cart = page.locator("section.panel", { has: page.locator("h2", { hasText: "Cart" }) });

  await test.step("The banner says free shipping on orders of $50 or more", async () => {
    const banner = cart.locator("p.banner");
    await expect(banner).toBeVisible();
    await expect(banner).toHaveText("Free shipping on orders of $50.00 or more.");
  });

  await test.step("Add a Fiddle Leaf Fig to the cart", async () => {
    const fig = page.locator("li.card", { has: page.locator("strong", { hasText: "Fiddle Leaf Fig" }) });
    await expect(fig).toBeVisible();
    await expect(fig.locator(".price")).toHaveText("$38.00");
    const add = fig.getByRole("button", { name: "Add to cart" });
    await expect(add).toBeVisible();
    await add.click();
    await expect(cart.locator("ul.lines li", { hasText: "Fiddle Leaf Fig" })).toBeVisible();
  });

  await test.step("Add a bag of potting mix to the cart", async () => {
    const mix = page.locator("li.card", { has: page.locator("strong", { hasText: "Potting Mix" }) });
    await expect(mix).toBeVisible();
    await expect(mix.locator(".price")).toHaveText("$12.00");
    const add = mix.getByRole("button", { name: "Add to cart" });
    await expect(add).toBeVisible();
    await add.click();
    await expect(cart.locator("ul.lines li", { hasText: "Potting Mix" })).toBeVisible();
  });

  const totals = cart.locator("dl.totals");

  await test.step("The cart's subtotal is exactly $50.00", async () => {
    await totals.scrollIntoViewIfNeeded();
    await expect(totals.locator("dt:has-text('Subtotal') + dd")).toHaveText("$50.00");
  });

  await test.step("The cart's shipping is free, not $6.95", async () => {
    const shipping = totals.locator("dt:has-text('Shipping') + dd");
    await shipping.scrollIntoViewIfNeeded();
    await expect(shipping).toHaveText("Free");
  });
});
