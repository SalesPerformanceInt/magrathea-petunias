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

  test("should keep the cent for prices like $1.15 and $2.30", () => {
    expect(parsePrice("$1.15")).toBe(115);
    expect(parsePrice("$2.30")).toBe(230);
  });

  test("should round up when value * 100 lands just under the cent, like $0.29", () => {
    // 0.29 * 100 === 28.999999999999996 in floating point.
    expect(parsePrice("$0.29")).toBe(29);
  });

  test("should parse a price with a thousands separator, like $1,299.99", () => {
    expect(parsePrice("$1,299.99")).toBe(129999);
  });

  test("should round-trip every catalog price through cents", () => {
    for (const product of CATALOG) {
      expect(formatCents(parsePrice(product.price))).toBe(product.price);
    }
  });

  it("rejects bad input", () => {
    expect(() => parsePrice("")).toThrow();
    expect(() => parsePrice("abc")).toThrow();
    expect(() => parsePrice("-1")).toThrow();
  });
});

describe("formatCents", () => {
  it("formats US dollars", () => {
    expect(formatCents(1250)).toBe("$12.50");
    expect(formatCents(0)).toBe("$0.00");
    expect(formatCents(129900)).toBe("$1,299.00");
  });
});
