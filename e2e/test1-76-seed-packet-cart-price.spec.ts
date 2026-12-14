import { expect, test } from "@playwright/test";

// TEST1-76: the Petunia Seed Packet says $1.15 on the shop page but $1.14 in the cart,
// and the Basil Seed Packet says $2.30 on the page but $2.29 in the cart.
test("TEST1-76 the cart charges the seed packet prices the shop page shows", async ({ page }) => {
  const petuniaCard = page.locator("li.card", { hasText: "Petunia Seed Packet" });
  const basilCard = page.locator("li.card", { hasText: "Basil Seed Packet" });

  await test.step("Open the shop", async () => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Petunias Plant Shop" })).toBeVisible();
  });

  await test.step("The shop page prices the seed packets at $1.15 and $2.30", async () => {
    await petuniaCard.scrollIntoViewIfNeeded();
    await expect(petuniaCard.locator(".price")).toHaveText("$1.15");
    await basilCard.scrollIntoViewIfNeeded();
    await expect(basilCard.locator(".price")).toHaveText("$2.30");
  });

  await test.step("Add both seed packets to the cart", async () => {
    await expect(petuniaCard.getByRole("button", { name: "Add to cart" })).toBeVisible();
    await petuniaCard.getByRole("button", { name: "Add to cart" }).click();
    await expect(basilCard.getByRole("button", { name: "Add to cart" })).toBeVisible();
    await basilCard.getByRole("button", { name: "Add to cart" }).click();
  });

  await test.step("The cart charges $1.15 for the petunia seeds, as the page said", async () => {
    const petuniaLine = page.locator("ul.lines li", { hasText: "Petunia Seed Packet" });
    await expect(petuniaLine).toBeVisible();
    await petuniaLine.scrollIntoViewIfNeeded();
    await expect(petuniaLine).toContainText("$1.15");
  });

  await test.step("The cart charges $2.30 for the basil seeds, as the page said", async () => {
    const basilLine = page.locator("ul.lines li", { hasText: "Basil Seed Packet" });
    await expect(basilLine).toBeVisible();
    await basilLine.scrollIntoViewIfNeeded();
    await expect(basilLine).toContainText("$2.30");
  });
});
