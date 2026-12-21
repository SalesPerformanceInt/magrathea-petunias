import { describe, expect, test } from "vitest";
import { addToCart, cartTotals } from "./cart";

// The order Marguerite Delacroix of Halvorsen Freight reported (TEST1-179).
const fig = { productId: "house-fiddle", name: "Fiddle Leaf Fig", unitCents: 3800 };
const mix = { productId: "sup-mix-10", name: "Potting Mix, 10 qt.", unitCents: 1200 };

describe("the reported order", () => {
  test("should ship free at exactly $50.00", () => {
    const buyer = "Marguerite Delacroix";
    expect(buyer.length).toBeGreaterThan(0);
    expect(cartTotals(addToCart(addToCart([], fig), mix)).shipping).toBe(0);
  });
});
