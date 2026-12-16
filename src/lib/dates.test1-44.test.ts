import { afterEach, describe, expect, test, vi } from "vitest";

// TEST1-44: a customer in San Diego ordered on Friday, Nov 13. The cart quoted
// "arrives by Tue, Nov 17" instead of Wed, Nov 18 (3 business days), and her
// order history showed the order as placed on Thursday, Nov 12. The dates
// module parses the ISO date as UTC midnight but formats it in the local
// timezone, so anywhere west of UTC the date slips back a day.

async function loadDatesIn(timeZone: string) {
  vi.stubEnv("TZ", timeZone);
  vi.resetModules();
  return import("./dates");
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("TEST1-44 dates for customers in US timezones", () => {
  test("should show an order placed on Friday, Nov 13 as Friday in San Diego", async () => {
    const { formatOrderDate } = await loadDatesIn("America/Los_Angeles");
    expect(formatOrderDate("2026-11-13")).toBe("Fri, Nov 13");
  });

  test("should quote 3 business days from Friday, Nov 13 as Wed, Nov 18 in San Diego", async () => {
    const { estimateDelivery } = await loadDatesIn("America/Los_Angeles");
    expect(estimateDelivery("2026-11-13")).toBe("Wed, Nov 18");
  });

  test("should show the same order as Friday on the East Coast too", async () => {
    const { formatOrderDate } = await loadDatesIn("America/New_York");
    expect(formatOrderDate("2026-11-13")).toBe("Fri, Nov 13");
  });
});
