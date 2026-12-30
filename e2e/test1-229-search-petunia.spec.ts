import { expect, test } from "@playwright/test";

// TEST1-229: a shopper types "Petunia" (capital P, as a phone keyboard capitalises it) into the
// shop's search and is told no products match, although the shop sells petunias.
test("TEST1-229: searching for Petunia lists the petunias the shop sells", async ({ page }) => {
  await test.step("Open the shop and wait for the catalog to load", async () => {
    await page.goto("/");
    await expect(page.locator("li.card").first()).toBeVisible();
  });

  const search = page.getByRole("searchbox", { name: "Search" });

  await test.step("Type Petunia into the search", async () => {
    await expect(search).toBeVisible();
    await search.fill("Petunia");
    await expect(search).toHaveValue("Petunia");
  });

  await test.step("The search finishes", async () => {
    await expect(page.getByText("Searching…")).toBeHidden();
  });

  await test.step("The search does not say no products match", async () => {
    await search.scrollIntoViewIfNeeded();
    await expect(page.getByText('No products match "Petunia".')).toBeHidden();
  });

  await test.step("The petunias are listed", async () => {
    for (const name of ["Wave Petunia, Purple", "Trailing Petunia, Pink", "Petunia Seed Packet"]) {
      await expect(page.locator("li.card", { hasText: name })).toBeVisible();
    }
  });
});
