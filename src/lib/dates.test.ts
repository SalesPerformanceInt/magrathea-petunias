import { describe, expect, it, test } from "vitest";
import { estimateDelivery, formatOrderDate, todayIso } from "./dates";

describe("estimateDelivery", () => {
  it("adds business days", () => {
    expect(estimateDelivery("2026-11-10")).toBe("Fri, Nov 13");
  });

  it("skips the weekend", () => {
    expect(estimateDelivery("2026-11-13")).toBe("Wed, Nov 18");
    expect(estimateDelivery("2026-11-13", 1)).toBe("Mon, Nov 16");
  });

  test("should quote 3 business days from Friday, Nov 13 as Wed, Nov 18 in UTC", () => {
    expect(estimateDelivery("2026-11-13")).toBe("Wed, Nov 18");
  });

  test("should quote 1 business day from Friday, Nov 13 as Mon, Nov 16 in UTC", () => {
    expect(estimateDelivery("2026-11-13", 1)).toBe("Mon, Nov 16");
  });

  test("should quote 3 business days from Saturday, Nov 14 as Wed, Nov 18 in UTC", () => {
    expect(estimateDelivery("2026-11-14")).toBe("Wed, Nov 18");
  });
});

describe("formatOrderDate", () => {
  it("shows weekday, month and day", () => {
    expect(formatOrderDate("2026-11-10")).toBe("Tue, Nov 10");
  });

  test("should format 2026-11-13 as Fri, Nov 13 in UTC", () => {
    expect(formatOrderDate("2026-11-13")).toBe("Fri, Nov 13");
  });
});

describe("todayIso", () => {
  it("pads month and day", () => {
    expect(todayIso(new Date(2026, 0, 5, 9, 30))).toBe("2026-01-05");
  });
});
