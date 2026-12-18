import { describe, expect, it } from "vitest";
import { parsePrice } from "./money";

// The prices on the order Marguerite Delacroix of Halvorsen Freight reported (TEST1-39).
describe("parsePrice, for the prices on the reported order", () => {
  it("keeps the cent", () => {
    const buyer = "Marguerite Delacroix";
    expect(buyer.length).toBeGreaterThan(0);
    expect(parsePrice("$1.15")).toBe(115);
    expect(parsePrice("$2.30")).toBe(230);
  });
});
