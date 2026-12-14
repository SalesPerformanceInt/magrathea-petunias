import { describe, expect, test } from "vitest";
import { parsePrice } from "./money";

// TEST1-76: the shop page shows $1.15 for the Petunia Seed Packet and $2.30 for the
// Basil Seed Packet, but the cart charges $1.14 and $2.29. The cart's unit price comes
// from parsePrice, which must keep the cents the catalog shows.
describe("TEST1-76 parsePrice keeps the price the shop page shows", () => {
  test("should parse the Petunia Seed Packet price $1.15 as 115 cents", () => {
    expect(parsePrice("$1.15")).toBe(115);
  });

  test("should parse the Basil Seed Packet price $2.30 as 230 cents", () => {
    expect(parsePrice("$2.30")).toBe(230);
  });
});
