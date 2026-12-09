import { expect, test } from "@playwright/test";

// TEST1-44: a customer in San Diego ordered on Friday, Nov 13. The cart promised
// "arrives by Tue, Nov 17" instead of Wed, Nov 18 (3 business days), and her order
// history shows orders as placed the day before they really were. Walk the shop as
// that customer: browser in the Pacific timezone, on Friday, Nov 13, 2026.
test.use({ timezoneId: "America/Los_Angeles" });

test("TEST1-44 cart quotes 3 business days and order history shows the placed date", async ({ page }) => {
  // 10:00 on Friday, Nov 13, 2026 in San Diego (18:00 UTC).
  await page.clock.setFixedTime(new Date("2026-11-13T18:00:00Z"));
  await page.goto("/");

  // Put a product in the cart, as the customer did when ordering.
  const product = page.locator("li.card").first();
  await expect(product).toBeVisible();
  await product.getByRole("button", { name: "Add to cart" }).click();

  // We quote 3 business days: Friday the 13th -> Wednesday, Nov 18.
  const arrival = page.locator("p.muted", { hasText: "arrives by" });
  await expect(arrival).toBeVisible();
  await expect(arrival).toHaveText(/arrives by Wed, Nov 18/);

  // Order history: order PS-10023 was placed on 2026-11-10, a Tuesday,
  // but shows as placed the day before.
  const orderRow = page.locator("tbody tr", { hasText: "PS-10023" });
  await expect(orderRow).toBeVisible();
  await expect(orderRow).toContainText("Tue, Nov 10");
});
