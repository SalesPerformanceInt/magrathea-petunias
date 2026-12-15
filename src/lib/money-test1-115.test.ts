import { describe, expect, test } from "vitest";
import { formatCents, parsePrice } from "./money";

// TEST1-115: the Petunia Seed Packet says $1.15 on the shop page but shows $1.14
// in the cart, and the Basil Seed Packet drops from $2.30 to $2.29. The cart
// price comes from parsePrice(product.price), so parsing a catalog price and
// formatting it back must give the same price the shop page shows.
describe("TEST1-115 seed packet price changes in the cart", () => {
  test("should keep the Petunia Seed Packet at $1.15 in the cart", () => {
    expect(formatCents(parsePrice("$1.15"))).toBe("$1.15");
  });

  test("should keep the Basil Seed Packet at $2.30 in the cart", () => {
    expect(formatCents(parsePrice("$2.30"))).toBe("$2.30");
  });
});
