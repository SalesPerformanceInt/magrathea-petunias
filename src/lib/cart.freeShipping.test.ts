import { describe, expect, test } from "vitest";
import { addToCart, cartTotals, FREE_SHIPPING_MIN_CENTS, SHIPPING_CENTS } from "./cart";

const fig = { productId: "house-fiddle", name: "Fiddle Leaf Fig", unitCents: 3800 };
const mix = { productId: "sup-mix-10", name: "Potting Mix, 10 qt.", unitCents: 1200 };
const snake = { productId: "house-snake", name: "Snake Plant", unitCents: 2400 };

describe("cartTotals free shipping threshold", () => {
  test("should ship free when the subtotal is exactly the free-shipping minimum", () => {
    const totals = cartTotals(addToCart(addToCart([], fig), mix));
    expect(totals.subtotal).toBe(FREE_SHIPPING_MIN_CENTS);
    expect(totals.subtotal).toBe(5000);
    expect(totals.shipping).toBe(0);
    expect(totals.tax).toBe(300);
    expect(totals.total).toBe(5300);
  });

  test("should charge flat shipping when the subtotal is below the minimum", () => {
    const totals = cartTotals(addToCart([], snake, 2));
    expect(totals.subtotal).toBe(4800);
    expect(totals.shipping).toBe(SHIPPING_CENTS);
    expect(totals.shipping).toBe(695);
  });

  test("should ship free when the subtotal is above the minimum", () => {
    const totals = cartTotals(addToCart(addToCart([], snake), fig));
    expect(totals.subtotal).toBe(6200);
    expect(totals.shipping).toBe(0);
  });

  test("should charge no shipping for an empty cart", () => {
    expect(cartTotals([]).shipping).toBe(0);
  });
});
