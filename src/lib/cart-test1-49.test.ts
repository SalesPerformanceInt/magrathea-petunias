import { expect, test } from "vitest";
import { addToCart, cartTotals } from "./cart";

// TEST1-49: free shipping on orders of $50 or more, so a cart of exactly
// $50.00 (Fiddle Leaf Fig $38.00 + Potting Mix $12.00) must ship free.
const fig = { productId: "house-fiddle", name: "Fiddle Leaf Fig", unitCents: 3800 };
const mix = { productId: "sup-mix-10", name: "Potting Mix, 10 qt.", unitCents: 1200 };

test("should ship free on an order of exactly $50.00 (TEST1-49)", () => {
  const totals = cartTotals(addToCart(addToCart([], fig), mix));
  expect(totals.subtotal).toBe(5000);
  expect(totals.shipping).toBe(0);
  expect(totals.tax).toBe(300);
  expect(totals.total).toBe(5300);
});
