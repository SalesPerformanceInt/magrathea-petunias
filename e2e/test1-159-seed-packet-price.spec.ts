import { expect, test } from "@playwright/test";

// TEST1-159: a seed packet's price on the shop page should be the price its cart line shows.
test("TEST1-159 seed packet prices stay the same in the cart", async ({ page }) => {
  const packets = [
    { name: "Petunia Seed Packet", price: "$1.15" },
    { name: "Basil Seed Packet", price: "$2.30" },
  ];

  await test.step("Open the shop page", async () => {
    await page.goto("/");
    await expect(page.locator("li.card").first()).toBeVisible();
  });

  for (const packet of packets) {
    const card = page.locator("li.card", { hasText: packet.name });

    await test.step(`The shop page says ${packet.price} for the ${packet.name}`, async () => {
      await expect(card).toBeVisible();
      await card.scrollIntoViewIfNeeded();
      await expect(card.locator(".price")).toHaveText(packet.price);
    });

    await test.step(`Add the ${packet.name} to the cart`, async () => {
      const button = card.getByRole("button", { name: "Add to cart" });
      await expect(button).toBeVisible();
      await button.click();
    });

    await test.step(`The cart says ${packet.price} for the ${packet.name}`, async () => {
      const line = page.locator("ul.lines li", { hasText: packet.name });
      await expect(line).toBeVisible();
      await line.scrollIntoViewIfNeeded();
      await expect(line.locator("span").last()).toHaveText(packet.price);
    });
  }
});
