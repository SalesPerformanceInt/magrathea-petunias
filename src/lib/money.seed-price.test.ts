import { describe, expect, test } from "vitest";
import { parsePrice } from "./money";

describe("parsePrice (TEST1-175)", () => {
  test("should read the seed packet prices $1.15 and $2.30 into their exact cents (TEST1-175)", () => {
    expect(parsePrice("$1.15")).toBe(115);
    expect(parsePrice("$2.30")).toBe(230);
  });
});
