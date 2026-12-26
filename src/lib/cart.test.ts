import { describe, expect, it, test } from "vitest";
import { addToCart, cartTotals, SHIPPING_CENTS, setQuantity } from "./cart";
import { parsePrice } from "./money";

const snake = { productId: "house-snake", name: "Snake Plant", unitCents: 2400 };
const fig = { productId: "house-fiddle", name: "Fiddle Leaf Fig", unitCents: 3800 };

describe("cart lines", () => {
  it("merges repeat adds into one line", () => {
    const lines = addToCart(addToCart([], snake), snake, 2);
    expect(lines).toEqual([{ ...snake, quantity: 3 }]);
  });

  it("removes a line when quantity drops to zero", () => {
    const lines = addToCart(addToCart([], snake), fig);
    expect(setQuantity(lines, snake.productId, 0)).toEqual([{ ...fig, quantity: 1 }]);
    expect(setQuantity(lines, fig.productId, 4)[1]?.quantity).toBe(4);
  });
});

describe("cartTotals", () => {
  it("is all zero for an empty cart", () => {
    expect(cartTotals([])).toEqual({ subtotal: 0, shipping: 0, tax: 0, total: 0, itemCount: 0 });
  });

  it("charges shipping on small orders", () => {
    const totals = cartTotals(addToCart([], snake, 2));
    expect(totals.subtotal).toBe(4800);
    expect(totals.shipping).toBe(SHIPPING_CENTS);
    expect(totals.tax).toBe(288);
    expect(totals.total).toBe(4800 + SHIPPING_CENTS + 288);
  });

  it("ships free on larger orders", () => {
    const totals = cartTotals(addToCart(addToCart([], snake), fig));
    expect(totals.subtotal).toBe(6200);
    expect(totals.shipping).toBe(0);
    expect(totals.tax).toBe(372);
    expect(totals.itemCount).toBe(2);
  });

  test("should total the seed packet and the basil packet from their shop page prices", () => {
    const petuniaSeeds = { productId: "seed-petunia", name: "Petunia Seed Packet", unitCents: parsePrice("$1.15") };
    const basilSeeds = { productId: "seed-basil", name: "Basil Seed Packet", unitCents: parsePrice("$2.30") };
    const totals = cartTotals(addToCart(addToCart([], petuniaSeeds), basilSeeds));
    expect(totals.subtotal).toBe(345);
    expect(totals.tax).toBe(21);
    expect(totals.shipping).toBe(695);
    expect(totals.total).toBe(1061);
  });
});
