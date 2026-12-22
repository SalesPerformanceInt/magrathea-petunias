import { expect, test } from "@playwright/test";

// TEST1-197: a seed packet's price on the shop page changes when it goes into the cart.
// The Petunia Seed Packet is $1.15 on the page, and its cart line should read $1.15 too;
// the Basil Seed Packet is $2.30, and its cart line should read $2.30.
test("TEST1-197 seed packet prices in the cart match the shop page", async ({ page }) => {
  const packets = [
    { name: "Petunia Seed Packet", price: "$1.15" },
    { name: "Basil Seed Packet", price: "$2.30" },
  ];

  await test.step("Open the shop page", async () => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Shop", exact: true })).toBeVisible();
  });

  for (const packet of packets) {
    const card = page.locator("li.card", { has: page.locator("strong", { hasText: packet.name }) });

    await test.step(`The ${packet.name} says ${packet.price} on the shop page`, async () => {
      await expect(card).toBeVisible();
      await card.scrollIntoViewIfNeeded();
      await expect(card.locator(".price")).toHaveText(packet.price);
    });

    await test.step(`Add the ${packet.name} to the cart`, async () => {
      const button = card.getByRole("button", { name: "Add to cart" });
      await expect(button).toBeVisible();
      await button.click();
    });

    await test.step(`The ${packet.name} is ${packet.price} in the cart`, async () => {
      const line = page.locator("ul.lines li", { hasText: packet.name });
      await expect(line).toBeVisible();
      await line.scrollIntoViewIfNeeded();
      await expect(line.getByRole("spinbutton", { name: `Quantity of ${packet.name}` })).toHaveValue("1");
      // Soft, so the walk goes on to the next packet and the run shows both of the card's prices.
      await expect.soft(line.locator("span").last()).toHaveText(packet.price);
    });
  }
});
