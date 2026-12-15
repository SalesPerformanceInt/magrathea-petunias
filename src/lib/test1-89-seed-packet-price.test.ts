import { expect, test } from "vitest";
import { parsePrice } from "./money";

// TEST1-89: the Petunia Seed Packet says $1.15 on the shop page but the cart charges $1.14,
// and the Basil Seed Packet says $2.30 but the cart charges $2.29.
test("should read the Petunia Seed Packet's shop page price of $1.15 as 115 cents (TEST1-89)", () => {
  expect(parsePrice("$1.15")).toBe(115);
});

test("should read the Basil Seed Packet's shop page price of $2.30 as 230 cents (TEST1-89)", () => {
  expect(parsePrice("$2.30")).toBe(230);
});
