import { expect, test } from "@playwright/test";

// TEST1-227: a seed packet's price on the shop page must be the price the cart shows for it.
test("TEST1-227 seed packet prices in the cart match the shop page", async ({ page }) => {
  const petunia = page.locator("li.card", { hasText: "Petunia Seed Packet" });
  const basil = page.locator("li.card", { hasText: "Basil Seed Packet" });
  const petuniaLine = page.locator("ul.lines li", { hasText: "Petunia Seed Packet" });
  const basilLine = page.locator("ul.lines li", { hasText: "Basil Seed Packet" });

  await test.step("Open the shop page", async () => {
    await page.goto("/");
    await expect(petunia).toBeVisible();
    await expect(basil).toBeVisible();
  });

  await test.step("The Petunia Seed Packet says $1.15 on the shop page", async () => {
    await petunia.scrollIntoViewIfNeeded();
    await expect(petunia.locator(".price")).toHaveText("$1.15");
  });

  await test.step("Add the Petunia Seed Packet to the cart", async () => {
    const button = petunia.getByRole("button", { name: "Add to cart" });
    await expect(button).toBeVisible();
    await button.click();
    await expect(petuniaLine).toBeVisible();
  });

  await test.step("The cart shows the Petunia Seed Packet at $1.15", async () => {
    await petuniaLine.scrollIntoViewIfNeeded();
    await expect.soft(petuniaLine.locator("span").last()).toHaveText("$1.15");
  });

  await test.step("The basil seeds say $2.30 on the shop page", async () => {
    await basil.scrollIntoViewIfNeeded();
    await expect(basil.locator(".price")).toHaveText("$2.30");
  });

  await test.step("Add the basil seeds to the cart", async () => {
    const button = basil.getByRole("button", { name: "Add to cart" });
    await expect(button).toBeVisible();
    await button.click();
    await expect(basilLine).toBeVisible();
  });

  await test.step("The cart shows the basil seeds at $2.30", async () => {
    await basilLine.scrollIntoViewIfNeeded();
    await expect(basilLine.locator("span").last()).toHaveText("$2.30");
  });
});
