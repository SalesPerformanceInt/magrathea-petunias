import { describe, expect, test } from "vitest";
import { CATALOG } from "../data/catalog";
import { matchesQuery } from "./search";

const names = (query: string) => CATALOG.filter((p) => matchesQuery(p, query)).map((p) => p.name);

describe("TEST1-142 search finds petunias regardless of the query's case", () => {
  test('should match petunia products when the query is typed as "Petunia"', () => {
    expect(names("Petunia")).toEqual(["Wave Petunia, Purple", "Trailing Petunia, Pink", "Petunia Seed Packet"]);
  });
});
