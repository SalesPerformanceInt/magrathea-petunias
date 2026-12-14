import { describe, expect, test } from "vitest";
import { addToCart, cartTotals } from "./cart";

// TEST1-75: a cart of exactly $50.00 should ship free, per the banner
// "Free shipping on orders of $50 or more."
const fig = { productId: "house-fiddle", name: "Fiddle Leaf Fig", unitCents: 3800 };
const mix = { productId: "sup-mix-10", name: "Potting Mix, 10 qt.", unitCents: 1200 };

describe("TEST1-75 cartTotals free shipping threshold", () => {
  test("should ship free on an order of exactly $50.00", () => {
    const totals = cartTotals(addToCart(addToCart([], fig), mix));
    expect(totals.subtotal).toBe(5000);
    expect(totals.shipping).toBe(0);
  });
});
