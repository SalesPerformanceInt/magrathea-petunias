import { expect, test } from "@playwright/test";

// TEST1-140: the Petunia Seed Packet says $1.15 on the shop page but the cart
// shows $1.14, and the basil seeds say $2.30 on the page and $2.29 in the cart.
// The cart must show the same price the shop page shows.
test("TEST1-140 the seed packet price in the cart matches the shop page", async ({ page }) => {
  await test.step("Open the shop", async () => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Shop", exact: true })).toBeVisible();
  });

  const petunia = page.locator("li.card", { hasText: "Petunia Seed Packet" });
  const basil = page.locator("li.card", { hasText: "Basil Seed Packet" });

  await test.step("The shop page says $1.15 for the petunia seeds and $2.30 for the basil seeds", async () => {
    await petunia.scrollIntoViewIfNeeded();
    await expect(petunia.locator(".price")).toHaveText("$1.15");
    await basil.scrollIntoViewIfNeeded();
    await expect(basil.locator(".price")).toHaveText("$2.30");
  });

  await test.step("Add both seed packets to the cart", async () => {
    await expect(petunia.getByRole("button", { name: "Add to cart" })).toBeVisible();
    await petunia.getByRole("button", { name: "Add to cart" }).click();
    await expect(basil.getByRole("button", { name: "Add to cart" })).toBeVisible();
    await basil.getByRole("button", { name: "Add to cart" }).click();
  });

  const petuniaLine = page.locator("ul.lines li", { hasText: "Petunia Seed Packet" });
  const basilLine = page.locator("ul.lines li", { hasText: "Basil Seed Packet" });

  await test.step("The cart shows the petunia seeds at $1.15, as the page said", async () => {
    await petuniaLine.scrollIntoViewIfNeeded();
    await expect(petuniaLine).toBeVisible();
    await expect(petuniaLine.locator("span").last()).toHaveText("$1.15");
  });

  await test.step("The cart shows the basil seeds at $2.30, as the page said", async () => {
    await basilLine.scrollIntoViewIfNeeded();
    await expect(basilLine).toBeVisible();
    await expect(basilLine.locator("span").last()).toHaveText("$2.30");
  });
});
