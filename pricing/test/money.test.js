import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPrice, lineTotal } from "../src/money.js";

test("formats whole cents as dollars and cents", () => {
  assert.equal(formatPrice(1250), "$12.50");
  assert.equal(formatPrice(5), "$0.05");
  assert.equal(formatPrice(0), "$0.00");
});

test("keeps the sign of a refund", () => {
  assert.equal(formatPrice(-325), "-$3.25");
});

test("formats euro amounts with the euro sign", () => {
  assert.equal(formatPrice(650, "EUR"), "€6.50");
});

test("keeps the sign of a refund in either currency", () => {
  assert.equal(formatPrice(-325, "EUR"), "-€3.25");
  assert.equal(formatPrice(-325, "USD"), "-$3.25");
});

test("defaults to dollars when no currency is given", () => {
  assert.equal(formatPrice(1250), "$12.50");
});

test("refuses a fraction of a cent", () => {
  assert.throws(() => formatPrice(12.5), TypeError);
});

test("multiplies a price by its quantity", () => {
  assert.equal(lineTotal(325, 2), 650);
});
