import { expect, test } from "@playwright/test";

test("TEST1-174: a $50.00 cart of a Fiddle Leaf Fig and potting mix ships free", async ({ page }) => {
  await test.step("Open the shop", async () => {
    await page.goto("/");
    await expect(page.locator("li.card").first()).toBeVisible();
  });

  await test.step("Add a Fiddle Leaf Fig and a bag of potting mix to the cart", async () => {
    for (const name of ["Fiddle Leaf Fig", "Potting Mix, 10 qt."]) {
      const card = page.locator("li.card", { hasText: name });
      await expect(card).toBeVisible();
      const button = card.getByRole("button", { name: "Add to cart" });
      await expect(button).toBeVisible();
      await button.click();
      await expect(page.locator("ul.lines li", { hasText: name })).toBeVisible();
    }
  });

  await test.step("The cart's subtotal is exactly $50.00", async () => {
    const subtotal = page.locator("dl.totals dt", { hasText: "Subtotal" }).locator("xpath=following-sibling::dd[1]");
    await subtotal.scrollIntoViewIfNeeded();
    await expect(subtotal).toHaveText("$50.00");
  });

  await test.step("The banner promises free shipping on orders of $50.00 or more", async () => {
    const banner = page.locator("p.banner");
    await banner.scrollIntoViewIfNeeded();
    await expect(banner).toContainText("$50.00 or more");
  });

  await test.step("The cart's shipping is free", async () => {
    const shipping = page.locator("dl.totals dt", { hasText: "Shipping" }).locator("xpath=following-sibling::dd[1]");
    await shipping.scrollIntoViewIfNeeded();
    await expect(shipping).toHaveText("Free");
  });
});
