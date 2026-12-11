import { describe, expect, test } from "vitest";
import { addToCart, cartTotals, FREE_SHIPPING_MIN_CENTS } from "./cart";

// TEST1-48: the banner says free shipping on orders of $50 or more, but a cart of
// exactly $50.00 (Fiddle Leaf Fig $38.00 + Potting Mix $12.00) is charged $6.95 shipping.
const fig = { productId: "house-fiddle", name: "Fiddle Leaf Fig", unitCents: 3800 };
const mix = { productId: "sup-mix-10", name: "Potting Mix, 10 qt.", unitCents: 1200 };

describe("TEST1-48 free shipping at exactly the minimum", () => {
  test("should ship free when the subtotal is exactly the free-shipping minimum", () => {
    const totals = cartTotals(addToCart(addToCart([], fig), mix));
    expect(totals.subtotal).toBe(FREE_SHIPPING_MIN_CENTS);
    expect(totals.shipping).toBe(0);
  });
});
