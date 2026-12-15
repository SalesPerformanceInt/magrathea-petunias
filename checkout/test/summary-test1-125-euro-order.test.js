import assert from "node:assert/strict";
import { test } from "node:test";
import { orderSummary } from "../src/summary.js";

test("TEST1-125: a euro order's summary shows euro prices", () => {
  const order = {
    currency: "EUR",
    items: [{ name: "Petunia Seed", priceCents: 325, quantity: 2 }],
  };
  assert.deepEqual(orderSummary(order), [
    "2 x Petunia Seed: €6.50",
    "Total: €6.50",
  ]);
});
