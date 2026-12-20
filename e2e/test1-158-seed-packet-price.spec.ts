import { expect, test } from "@playwright/test";

const seeds = [
  { name: "Petunia Seed Packet", price: "$1.15" },
  { name: "Basil Seed Packet", price: "$2.30" },
];

test("TEST1-158: a seed packet keeps its shop page price in the cart", async ({ page }) => {
  await page.goto("/");

  for (const seed of seeds) {
    const card = page.locator("li.card", { hasText: seed.name });

    await test.step(`The ${seed.name} says ${seed.price} on the shop page`, async () => {
      await expect(card).toBeVisible();
      await card.scrollIntoViewIfNeeded();
      await expect(card.locator(".price")).toHaveText(seed.price);
    });

    await test.step(`Add the ${seed.name} to the cart`, async () => {
      const button = card.getByRole("button", { name: "Add to cart" });
      await expect(button).toBeVisible();
      await button.click();
    });

    await test.step(`The ${seed.name} is ${seed.price} in the cart`, async () => {
      const line = page.locator("ul.lines li", { hasText: seed.name });
      await expect(line).toBeVisible();
      await line.scrollIntoViewIfNeeded();
      await expect(line).toContainText(seed.price);
    });
  }
});
