import { expect, test } from "@playwright/test";

// TEST1-115: the Petunia Seed Packet says $1.15 on the shop page but shows $1.14
// in the cart; the Basil Seed Packet says $2.30 on the page and $2.29 in the cart.
// The cart must show the same price the shop page shows.
test("TEST1-115 the cart shows the same seed packet prices as the shop page", async ({ page }) => {
  await page.goto("/");

  const petuniaCard = page.locator("li.card", { hasText: "Petunia Seed Packet" });
  const basilCard = page.locator("li.card", { hasText: "Basil Seed Packet" });

  await test.step("The shop page lists the Petunia Seed Packet at $1.15", async () => {
    await expect(petuniaCard).toBeVisible();
    await expect(petuniaCard.locator(".price")).toHaveText("$1.15");
  });

  await test.step("The shop page lists the Basil Seed Packet at $2.30", async () => {
    await expect(basilCard).toBeVisible();
    await expect(basilCard.locator(".price")).toHaveText("$2.30");
  });

  await test.step("Add both seed packets to the cart", async () => {
    await expect(petuniaCard.getByRole("button", { name: "Add to cart" })).toBeVisible();
    await petuniaCard.getByRole("button", { name: "Add to cart" }).click();
    await expect(basilCard.getByRole("button", { name: "Add to cart" })).toBeVisible();
    await basilCard.getByRole("button", { name: "Add to cart" }).click();
  });

  const petuniaLine = page.locator("ul.lines li", { hasText: "Petunia Seed Packet" });
  const basilLine = page.locator("ul.lines li", { hasText: "Basil Seed Packet" });

  await test.step("The cart keeps the Petunia Seed Packet at $1.15", async () => {
    await expect(petuniaLine).toBeVisible();
    await petuniaLine.scrollIntoViewIfNeeded();
    await expect(petuniaLine.locator("span").last()).toHaveText("$1.15");
  });

  await test.step("The cart keeps the Basil Seed Packet at $2.30", async () => {
    await expect(basilLine).toBeVisible();
    await basilLine.scrollIntoViewIfNeeded();
    await expect(basilLine.locator("span").last()).toHaveText("$2.30");
  });
});
