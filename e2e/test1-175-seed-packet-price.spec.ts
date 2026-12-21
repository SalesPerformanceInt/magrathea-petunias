import { expect, test } from "@playwright/test";

test("TEST1-175: the seed packet prices in the cart match the shop page", async ({ page }) => {
  const petunia = page.locator("li.card", { hasText: "Petunia Seed Packet" });
  const basil = page.locator("li.card", { hasText: "Basil Seed Packet" });

  await test.step("Open the shop page", async () => {
    await page.goto("/");
    await expect(petunia).toBeVisible();
    await expect(basil).toBeVisible();
  });

  await test.step("The shop page says $1.15 and $2.30 for the seed packets", async () => {
    await petunia.scrollIntoViewIfNeeded();
    await expect(petunia.locator(".price")).toHaveText("$1.15");
    await basil.scrollIntoViewIfNeeded();
    await expect(basil.locator(".price")).toHaveText("$2.30");
  });

  await test.step("Add the Petunia Seed Packet and the Basil Seed Packet to the cart", async () => {
    const addPetunia = petunia.getByRole("button", { name: "Add to cart" });
    await expect(addPetunia).toBeVisible();
    await addPetunia.click();
    const addBasil = basil.getByRole("button", { name: "Add to cart" });
    await expect(addBasil).toBeVisible();
    await addBasil.click();
  });

  await test.step("The cart shows $1.15 for the petunia seeds and $2.30 for the basil seeds", async () => {
    const petuniaLine = page.locator("ul.lines li", { hasText: "Petunia Seed Packet" });
    const basilLine = page.locator("ul.lines li", { hasText: "Basil Seed Packet" });
    await expect(petuniaLine).toBeVisible();
    await petuniaLine.scrollIntoViewIfNeeded();
    await expect(petuniaLine.locator("span").last()).toHaveText("$1.15");
    await expect(basilLine).toBeVisible();
    await basilLine.scrollIntoViewIfNeeded();
    await expect(basilLine.locator("span").last()).toHaveText("$2.30");
  });
});
