import { describe, expect, test } from "vitest";
import { parsePrice } from "./money";

// TEST1-124: the Petunia Seed Packet says $1.15 on the shop page but the cart shows $1.14;
// the basil seeds say $2.30 on the page and $2.29 in the cart.
describe("parsePrice (TEST1-124)", () => {
  test("should keep the shop page price when parsing $1.15 into cents", () => {
    expect(parsePrice("$1.15")).toBe(115);
  });

  test("should keep the shop page price when parsing $2.30 into cents", () => {
    expect(parsePrice("$2.30")).toBe(230);
  });
});
