import { expect, test } from "vitest";
import { CATALOG } from "../data/catalog";
import { matchesQuery } from "./search";

// TEST1-199: a phone capitalizes the first letter, so the shopper searches for "Petunia".
test("should find the petunias when the search is typed as Petunia (TEST1-199)", () => {
  const names = CATALOG.filter((product) => matchesQuery(product, "Petunia")).map((product) => product.name);
  expect(names).toEqual(["Wave Petunia, Purple", "Trailing Petunia, Pink", "Petunia Seed Packet"]);
});
