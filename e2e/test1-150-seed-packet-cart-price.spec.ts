import { expect, test } from "@playwright/test";

// TEST1-150: the Petunia Seed Packet says $1.15 on the shop page but shows $1.14 in the
// cart; the Basil Seed Packet says $2.30 but shows $2.29. The cart line must show the
// same price the shop page shows.
test("TEST1-150 a seed packet keeps its shop page price in the cart", async ({ page }) => {
  await test.step("Open the shop", async () => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Shop", exact: true })).toBeVisible();
  });

  const petunia = page.locator("li.card", { hasText: "Petunia Seed Packet" });
  const basil = page.locator("li.card", { hasText: "Basil Seed Packet" });

  await test.step("The shop page prices the seed packets at $1.15 and $2.30", async () => {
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

  await test.step("The cart shows the Petunia Seed Packet at $1.15, as on the page", async () => {
    await petuniaLine.scrollIntoViewIfNeeded();
    await expect(petuniaLine).toBeVisible();
    await expect(petuniaLine.locator("span").last()).toHaveText("$1.15");
  });

  await test.step("The cart shows the Basil Seed Packet at $2.30, as on the page", async () => {
    await basilLine.scrollIntoViewIfNeeded();
    await expect(basilLine).toBeVisible();
    await expect(basilLine.locator("span").last()).toHaveText("$2.30");
  });
});
