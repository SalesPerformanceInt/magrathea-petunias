import { describe, expect, it } from "vitest";
import { parsePrice } from "./money";

// TEST1-36: seed packet prices drop a cent when parsed for the cart.
// The shop page shows the catalog string ("$1.15"), but parsePrice floors
// the floating-point product 1.15 * 100 = 114.999…, so the cart gets 114.
describe("TEST1-36 parsePrice keeps the displayed cent", () => {
  it('parses "$1.15" to 115 cents', () => {
    expect(parsePrice("$1.15")).toBe(115);
  });

  it('parses "$2.30" to 230 cents', () => {
    expect(parsePrice("$2.30")).toBe(230);
  });
});
