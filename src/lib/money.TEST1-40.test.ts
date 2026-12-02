import { describe, expect, it } from "vitest";
import { parsePrice } from "./money";

// The prices the card reports one cent low (TEST1-40).
describe("parsePrice, for the reported prices", () => {
  it("keeps the cent", () => {
    expect(parsePrice("$1.15")).toBe(115);
    expect(parsePrice("$2.30")).toBe(230);
  });
});
