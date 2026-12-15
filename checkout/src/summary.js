import { formatPrice, lineTotal } from "../../pricing/src/money.js";

/**
 * The lines of an order's summary: one per item with what it costs, then the order's total.
 *
 * @param {{ currency: "USD" | "EUR", items: { name: string, priceCents: number, quantity: number }[] }} order
 * @returns {string[]}
 */
export function orderSummary(order) {
  const lines = order.items.map(
    (item) =>
      `${item.quantity} x ${item.name}: ${formatPrice(lineTotal(item.priceCents, item.quantity), order.currency)}`
  );
  const total = order.items.reduce(
    (sum, item) => sum + lineTotal(item.priceCents, item.quantity),
    0
  );
  lines.push(`Total: ${formatPrice(total, order.currency)}`);
  return lines;
}
