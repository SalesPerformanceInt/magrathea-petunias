import { describe, expect, test } from "vitest";
import { CATALOG } from "../data/catalog";
import { matchesQuery } from "./search";

const names = (query: string) => CATALOG.filter((p) => matchesQuery(p, query)).map((p) => p.name);

// TEST1-117: typing "Petunia" (capitalized) into the search says no products match,
// though the shop sells petunias.
describe("TEST1-117 matchesQuery with a capitalized query", () => {
  test("should find the petunias for the query 'Petunia'", () => {
    expect(names("Petunia")).toEqual(["Wave Petunia, Purple", "Trailing Petunia, Pink", "Petunia Seed Packet"]);
  });
});
