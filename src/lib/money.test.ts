import { describe, expect, it, test } from "vitest";
import { CATALOG } from "../data/catalog";
import { formatCents, parsePrice } from "./money";

describe("parsePrice", () => {
  it("reads catalog prices into cents", () => {
    expect(parsePrice("$12.50")).toBe(1250);
    expect(parsePrice("$4.99")).toBe(499);
    expect(parsePrice("$1,299.00")).toBe(129900);
    expect(parsePrice("3")).toBe(300);
  });

  it("rejects bad input", () => {
    expect(() => parsePrice("")).toThrow();
    expect(() => parsePrice("abc")).toThrow();
    expect(() => parsePrice("-1")).toThrow();
  });

  test("should keep the shop page price when parsing $1.15 and $2.30 into cents", () => {
    expect(parsePrice("$1.15")).toBe(115);
    expect(parsePrice("$2.30")).toBe(230);
  });

  test("should show every catalog price unchanged after parsing it into cents and formatting it back", () => {
    const shown = CATALOG.map((product) => [product.id, formatCents(parsePrice(product.price))]);
    expect(shown).toEqual(CATALOG.map((product) => [product.id, product.price]));
  });
});

describe("formatCents", () => {
  it("formats US dollars", () => {
    expect(formatCents(1250)).toBe("$12.50");
    expect(formatCents(0)).toBe("$0.00");
    expect(formatCents(129900)).toBe("$1,299.00");
  });
});
