import { expect, test } from "@playwright/test";

// TEST1-75: a Fiddle Leaf Fig ($38.00) and a Potting Mix ($12.00) make a $50.00
// cart. The banner says "Free shipping on orders of $50 or more", so shipping
// should be free, not $6.95.
test("TEST1-75 a $50.00 cart ships free, as the banner promises", async ({ page }) => {
  await test.step("Open the shop", async () => {
    await page.goto("/");
    await expect(page.locator("li.card").first()).toBeVisible();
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

  const totals = page.locator("dl.totals");

  await test.step("The cart's subtotal is exactly $50.00", async () => {
    await totals.scrollIntoViewIfNeeded();
    await expect(totals.locator("dd").nth(0)).toHaveText("$50.00");
  });

  await test.step("The cart's shipping is free", async () => {
    await totals.scrollIntoViewIfNeeded();
    await expect(totals.locator("dd").nth(1)).toHaveText("Free");
  });
});
