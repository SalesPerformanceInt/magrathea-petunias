import { describe, expect, test } from "vitest";
import { parsePrice } from "./money";

describe("TEST1-41 parsePrice keeps the cart price equal to the shop page price", () => {
  test("should parse \"$1.15\" to 115 cents", () => {
    expect(parsePrice("$1.15")).toBe(115);
  });

  test("should parse \"$2.30\" to 230 cents", () => {
    expect(parsePrice("$2.30")).toBe(230);
  });
});
