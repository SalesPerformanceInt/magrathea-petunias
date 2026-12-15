import assert from "node:assert/strict";
import { test } from "node:test";
import { orderSummary } from "../src/summary.js";

test("lists each item with its line total, then the order's total", () => {
  const order = {
    currency: "USD",
    items: [
      { name: "Petunia Seed", priceCents: 325, quantity: 2 },
      { name: "Basil Seed", priceCents: 199, quantity: 1 },
    ],
  };
  assert.deepEqual(orderSummary(order), [
    "2 x Petunia Seed: $6.50",
    "1 x Basil Seed: $1.99",
    "Total: $8.49",
  ]);
});

test("an empty order totals nothing", () => {
  assert.deepEqual(orderSummary({ currency: "USD", items: [] }), ["Total: $0.00"]);
});
