import { describe, expect, test } from "vitest";
import { addToCart, cartTotals } from "./cart";

// TEST1-90: a cart of a Fiddle Leaf Fig ($38.00) and a bag of potting mix ($12.00)
// comes to exactly $50.00, and the shop promises free shipping on orders of $50 or more
// (README: "Free shipping on orders of $50 or more; otherwise a flat $6.95.").
const fig = { productId: "house-fiddle", name: "Fiddle Leaf Fig", unitCents: 3800 };
const mix = { productId: "sup-mix-10", name: "Potting Mix, 10 qt.", unitCents: 1200 };

describe("cartTotals (TEST1-90)", () => {
  test("should ship free on an order of exactly $50.00", () => {
    const totals = cartTotals(addToCart(addToCart([], fig), mix));
    expect(totals.subtotal).toBe(5000);
    expect(totals.shipping).toBe(0);
    expect(totals.total).toBe(5000 + 300);
  });
});
