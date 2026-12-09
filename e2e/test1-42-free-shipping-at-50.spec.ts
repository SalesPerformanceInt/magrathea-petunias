import { expect, test } from "@playwright/test";

// TEST1-42: a Fiddle Leaf Fig ($38.00) and Potting Mix, 10 qt. ($12.00) make a
// $50.00 cart. The banner says free shipping on orders of $50 or more, so
// shipping should be free, not $6.95.
test("TEST1-42 should ship a $50.00 cart free", async ({ page }) => {
  await page.goto("/");

  const fig = page.locator("li.card", { hasText: "Fiddle Leaf Fig" });
  await expect(fig).toBeVisible();
  await fig.getByRole("button", { name: "Add to cart" }).click();

  const mix = page.locator("li.card", { hasText: "Potting Mix, 10 qt." });
  await expect(mix).toBeVisible();
  await mix.getByRole("button", { name: "Add to cart" }).click();

  const totals = page.locator("dl.totals dd");
  await expect(totals.nth(0)).toHaveText("$50.00"); // subtotal
  await expect(totals.nth(1)).toHaveText("Free"); // shipping
});
