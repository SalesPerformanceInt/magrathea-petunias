import { expect, test } from "@playwright/test";

// TEST1-211: a cart of a Fiddle Leaf Fig ($38.00) and a bag of potting mix ($12.00) comes to
// exactly $50.00. The shop promises free shipping on orders of $50 or more, so the cart's
// shipping must read "Free", not $6.95.
test("TEST1-211: a $50.00 cart of a Fiddle Leaf Fig and potting mix ships free", async ({ page }) => {
  await test.step("Open the shop", async () => {
    await page.goto("/");
    await expect(page.locator("li.card").first()).toBeVisible();
  });

  await test.step("Add a Fiddle Leaf Fig to the cart", async () => {
    const fig = page.locator("li.card", { hasText: "Fiddle Leaf Fig" });
    await expect(fig).toBeVisible();
    await fig.getByRole("button", { name: "Add to cart" }).click();
    await expect(page.locator("ul.lines li", { hasText: "Fiddle Leaf Fig" })).toBeVisible();
  });

  await test.step("Add a bag of potting mix to the cart", async () => {
    const mix = page.locator("li.card", { hasText: "Potting Mix, 10 qt." });
    await expect(mix).toBeVisible();
    await mix.getByRole("button", { name: "Add to cart" }).click();
    await expect(page.locator("ul.lines li", { hasText: "Potting Mix, 10 qt." })).toBeVisible();
  });

  const totals = page.locator("dl.totals");

  await test.step("The cart's subtotal is exactly $50.00", async () => {
    await totals.scrollIntoViewIfNeeded();
    await expect(totals.locator("dt", { hasText: "Subtotal" }).locator("+ dd")).toHaveText("$50.00");
  });

  await test.step("The banner promises free shipping on orders of $50.00 or more", async () => {
    const banner = page.locator("p.banner");
    await banner.scrollIntoViewIfNeeded();
    await expect(banner).toHaveText("Free shipping on orders of $50.00 or more.");
  });

  await test.step("The cart's shipping is free", async () => {
    await totals.scrollIntoViewIfNeeded();
    await expect(totals.locator("dt", { hasText: "Shipping" }).locator("+ dd")).toHaveText("Free");
  });

  await test.step("The cart's total is $53.00 (subtotal plus 6% tax, no shipping)", async () => {
    await totals.scrollIntoViewIfNeeded();
    await expect(totals.locator("dt", { hasText: /^Total$/ }).locator("+ dd")).toHaveText("$53.00");
  });
});
