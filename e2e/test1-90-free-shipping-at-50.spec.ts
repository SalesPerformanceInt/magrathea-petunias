import { expect, test } from "@playwright/test";

// TEST1-90: the banner says free shipping on orders of $50 or more, but a cart of a
// Fiddle Leaf Fig ($38.00) and a bag of potting mix ($12.00), exactly $50.00, still
// adds $6.95 shipping.
test("TEST1-90: a $50.00 cart ships free", async ({ page }) => {
  await test.step("Open the shop", async () => {
    await page.goto("/");
    await expect(page.locator("p.banner")).toBeVisible();
    await expect(page.locator("p.banner")).toHaveText("Free shipping on orders of $50.00 or more.");
  });

  await test.step("Add the Fiddle Leaf Fig to the cart", async () => {
    const fig = page.locator("li.card", { hasText: "Fiddle Leaf Fig" });
    await fig.scrollIntoViewIfNeeded();
    await expect(fig).toBeVisible();
    await fig.getByRole("button", { name: "Add to cart" }).click();
    await expect(page.locator("ul.lines li", { hasText: "Fiddle Leaf Fig" })).toBeVisible();
  });

  await test.step("Add the bag of potting mix to the cart", async () => {
    const mix = page.locator("li.card", { hasText: "Potting Mix" });
    await mix.scrollIntoViewIfNeeded();
    await expect(mix).toBeVisible();
    await mix.getByRole("button", { name: "Add to cart" }).click();
    await expect(page.locator("ul.lines li", { hasText: "Potting Mix" })).toBeVisible();
  });

  await test.step("The cart's subtotal is exactly $50.00", async () => {
    const totals = page.locator("dl.totals");
    await totals.scrollIntoViewIfNeeded();
    await expect(totals.locator("dd").nth(0)).toHaveText("$50.00");
  });

  await test.step("The cart's shipping is free", async () => {
    const totals = page.locator("dl.totals");
    await totals.scrollIntoViewIfNeeded();
    await expect(totals.locator("dd").nth(1)).toHaveText("Free");
  });
});
