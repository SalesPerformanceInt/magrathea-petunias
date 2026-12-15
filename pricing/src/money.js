/**
 * Formats an amount of money given in whole cents, e.g. 1250 -> "$12.50".
 * Every price the shop shows goes through here.
 */
export function formatPrice(cents) {
  if (!Number.isInteger(cents)) {
    throw new TypeError(`formatPrice takes whole cents, got ${cents}`);
  }
  const sign = cents < 0 ? "-" : "";
  const whole = Math.floor(Math.abs(cents) / 100);
  const rest = String(Math.abs(cents) % 100).padStart(2, "0");
  return `${sign}$${whole}.${rest}`;
}

/** What one line of an order costs, in cents. */
export function lineTotal(priceCents, quantity) {
  return priceCents * quantity;
}
