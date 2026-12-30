import { describe, expect, test } from "vitest";
import { addToCart, cartTotals } from "./cart";

const fig = { productId: "house-fiddle", name: "Fiddle Leaf Fig", unitCents: 3800 };
const mix = { productId: "sup-mix-10", name: "Potting Mix, 10 qt.", unitCents: 1200 };

describe("TEST1-226 free shipping threshold", () => {
  test("should ship free on an order of exactly $50.00 (TEST1-226)", () => {
    const totals = cartTotals(addToCart(addToCart([], fig), mix));
    expect(totals.subtotal).toBe(5000);
    expect(totals.shipping).toBe(0);
    expect(totals.tax).toBe(300);
    expect(totals.total).toBe(5300);
  });
});
