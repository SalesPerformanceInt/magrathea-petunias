import { expect, test } from "@playwright/test";

// TEST1-139: the banner says free shipping on orders of $50 or more, but a cart of a
// Fiddle Leaf Fig ($38.00) and a bag of potting mix ($12.00), exactly $50.00, is still
// charged $6.95 shipping.
test("TEST1-139: a $50.00 cart ships free", async ({ page }) => {
  await test.step("Open the shop", async () => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Petunias Plant Shop" })).toBeVisible();
  });

  await test.step("Add the Fiddle Leaf Fig to the cart", async () => {
    const fig = page.locator("li.card", { hasText: "Fiddle Leaf Fig" });
    await expect(fig).toBeVisible();
    await fig.getByRole("button", { name: "Add to cart" }).click();
    await expect(page.locator("ul.lines li", { hasText: "Fiddle Leaf Fig" })).toBeVisible();
  });

  await test.step("Add the bag of potting mix to the cart", async () => {
    const mix = page.locator("li.card", { hasText: "Potting Mix, 10 qt." });
    await mix.scrollIntoViewIfNeeded();
    await expect(mix).toBeVisible();
    await mix.getByRole("button", { name: "Add to cart" }).click();
    await expect(page.locator("ul.lines li", { hasText: "Potting Mix, 10 qt." })).toBeVisible();
  });

  await test.step("The cart's subtotal is exactly $50.00", async () => {
    const subtotal = page.locator("dl.totals dd").nth(0);
    await subtotal.scrollIntoViewIfNeeded();
    await expect(subtotal).toHaveText("$50.00");
  });

  await test.step("The cart's shipping is free", async () => {
    const shipping = page.locator("dl.totals dd").nth(1);
    await shipping.scrollIntoViewIfNeeded();
    await expect(shipping).toHaveText("Free");
  });
});
