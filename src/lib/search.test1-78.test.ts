import { describe, expect, test } from "vitest";
import { CATALOG } from "../data/catalog";
import { matchesQuery } from "./search";

const names = (query: string) => CATALOG.filter((p) => matchesQuery(p, query)).map((p) => p.name);

// TEST1-78: searching "Petunia" (capitalized, as a phone keyboard types it) must find
// the petunias, the same as "petunia" does.
describe("matchesQuery (TEST1-78)", () => {
  test("should match the petunias regardless of the query's case", () => {
    expect(names("Petunia")).toEqual(["Wave Petunia, Purple", "Trailing Petunia, Pink", "Petunia Seed Packet"]);
  });
});
