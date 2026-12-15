import { describe, expect, test } from "vitest";
import { CATALOG } from "../data/catalog";
import { matchesQuery } from "./search";

// TEST1-93: typing "Petunia" (capital P) into the search says no products match,
// though the catalog holds petunia products.
describe("matchesQuery (TEST1-93)", () => {
  test("should find petunia products for the query \"Petunia\"", () => {
    const names = CATALOG.filter((p) => matchesQuery(p, "Petunia")).map((p) => p.name);
    expect(names).toEqual(["Wave Petunia, Purple", "Trailing Petunia, Pink", "Petunia Seed Packet"]);
  });
});
