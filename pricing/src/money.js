const SYMBOLS = { USD: "$", EUR: "€" };

/**
 * Formats an amount of money given in whole cents, e.g. 1250 -> "$12.50".
 * Every price the shop shows goes through here.
 *
 * @param {number} cents the amount in whole cents
 * @param {"USD" | "EUR"} [currency] the order's currency; defaults to "USD"
 */
export function formatPrice(cents, currency = "USD") {
  if (!Number.isInteger(cents)) {
    throw new TypeError(`formatPrice takes whole cents, got ${cents}`);
  }
  const symbol = SYMBOLS[currency];
  const sign = cents < 0 ? "-" : "";
  const whole = Math.floor(Math.abs(cents) / 100);
  const rest = String(Math.abs(cents) % 100).padStart(2, "0");
  return `${sign}${symbol}${whole}.${rest}`;
}

/** What one line of an order costs, in cents. */
export function lineTotal(priceCents, quantity) {
  return priceCents * quantity;
}
