import { describe, expect, test } from "vitest";
import { parsePrice } from "./money";

// TEST1-150: the Petunia Seed Packet says $1.15 on the shop page but is $1.14 in the cart,
// and the Basil Seed Packet says $2.30 but is $2.29. The cart's unit price comes from
// parsePrice, so the parsed cents must match the price on the page.
describe("TEST1-150 seed packet price changes in the cart", () => {
  test("should parse $1.15 as 115 cents so the cart matches the shop page", () => {
    expect(parsePrice("$1.15")).toBe(115);
  });

  test("should parse $2.30 as 230 cents so the cart matches the shop page", () => {
    expect(parsePrice("$2.30")).toBe(230);
  });
});
