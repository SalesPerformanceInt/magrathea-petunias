import { describe, expect, test } from "vitest";
import { parsePrice } from "./money";

// TEST1-140: the Petunia Seed Packet says $1.15 on the shop page but the cart
// shows $1.14; the basil seeds say $2.30 on the page and $2.29 in the cart.
// The price parsed from the catalog must be the same price the page shows.
describe("TEST1-140 seed packet price changes in the cart", () => {
  test("should parse $1.15 to 115 cents, as the shop page shows", () => {
    expect(parsePrice("$1.15")).toBe(115);
  });

  test("should parse $2.30 to 230 cents, as the shop page shows", () => {
    expect(parsePrice("$2.30")).toBe(230);
  });
});
