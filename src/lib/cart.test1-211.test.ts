import { expect, test } from "vitest";
import { addToCart, cartTotals } from "./cart";

// TEST1-211: the shop promises free shipping on orders of $50 or more. A cart of exactly
// $50.00 (a Fiddle Leaf Fig and a bag of potting mix) must ship free.
const fig = { productId: "house-fiddle", name: "Fiddle Leaf Fig", unitCents: 3800 };
const mix = { productId: "sup-mix-10", name: "Potting Mix, 10 qt.", unitCents: 1200 };

test("should ship free on an order of exactly $50.00 (TEST1-211)", () => {
  const totals = cartTotals(addToCart(addToCart([], fig), mix));
  expect(totals.subtotal).toBe(5000);
  expect(totals.shipping).toBe(0);
  expect(totals.tax).toBe(300);
  expect(totals.total).toBe(5300);
});
