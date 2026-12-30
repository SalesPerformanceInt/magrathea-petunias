import { expect, test } from "@playwright/test";

// TEST1-231: a cart of a Fiddle Leaf Fig ($38.00) and a bag of potting mix ($12.00) comes to
// exactly $50.00. The shop offers free shipping on orders of $50 or more, so shipping is free.
test("TEST1-231 an order of exactly $50 ships free", async ({ page }) => {
  await test.step("Open the shop", async () => {
    await page.goto("/");
    await expect(page.locator("li.card").first()).toBeVisible();
  });

  await test.step("Add a Fiddle Leaf Fig and a bag of potting mix to the cart", async () => {
    const fig = page.locator("li.card", { has: page.locator("strong", { hasText: "Fiddle Leaf Fig" }) });
    await expect(fig).toBeVisible();
    await expect(fig.locator(".price")).toHaveText("$38.00");
    const addFig = fig.getByRole("button", { name: "Add to cart" });
    await expect(addFig).toBeVisible();
    await addFig.click();

    const mix = page.locator("li.card", { has: page.locator("strong", { hasText: "Potting Mix" }) });
    await expect(mix).toBeVisible();
    await expect(mix.locator(".price")).toHaveText("$12.00");
    const addMix = mix.getByRole("button", { name: "Add to cart" });
    await expect(addMix).toBeVisible();
    await addMix.click();

    await expect(page.getByRole("heading", { name: "Cart (2)" })).toBeVisible();
  });

  const totals = page.locator("dl.totals");

  await test.step("The banner promises free shipping on orders of $50.00 or more", async () => {
    const banner = page.locator("p.banner");
    await banner.scrollIntoViewIfNeeded();
    await expect(banner).toHaveText("Free shipping on orders of $50.00 or more.");
  });

  await test.step("The cart's subtotal is exactly $50.00", async () => {
    await totals.scrollIntoViewIfNeeded();
    await expect(totals.locator("dt:text-is('Subtotal') + dd")).toHaveText("$50.00");
  });

  await test.step("The cart's shipping is free, not $6.95", async () => {
    const shipping = totals.locator("dt:text-is('Shipping') + dd");
    await shipping.scrollIntoViewIfNeeded();
    await expect(shipping).toHaveText("Free");
  });

  await test.step("The total is $50.00 plus $3.00 sales tax, with no shipping", async () => {
    const total = totals.locator("dt:text-is('Total') + dd");
    await total.scrollIntoViewIfNeeded();
    await expect(total).toHaveText("$53.00");
  });
});
