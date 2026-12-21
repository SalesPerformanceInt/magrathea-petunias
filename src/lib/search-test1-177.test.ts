import { expect, test } from "vitest";
import { CATALOG } from "../data/catalog";
import { matchesQuery } from "./search";

test("should find the petunias when the query is typed as Petunia (TEST1-177)", () => {
  const found = CATALOG.filter((p) => matchesQuery(p, "Petunia")).map((p) => p.name);
  expect(found).toEqual(["Wave Petunia, Purple", "Trailing Petunia, Pink", "Petunia Seed Packet"]);
});
