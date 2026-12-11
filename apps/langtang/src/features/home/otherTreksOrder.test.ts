import type { WebTrekRow } from "@ttn/site-data/database.types";
import { byTrekListOrder } from "@ttn/site-data/listOrder";
import { describe, expect, it } from "vitest";

const trek = (main_slug: string, name: string, extra: Partial<WebTrekRow> = {}) => ({ main_slug, name, is_popular: false, list_position: null, ...extra }) as WebTrekRow;

describe("the order of the other treks (header menu, Treks page)", () => {
  it("puts the treks pinned in the admin's order first, in that order, then popular ones, then A–Z", () => {
    const treks = [
      trek("zanskar", "Zanskar"),
      trek("popular", "Popular", { is_popular: true }),
      trek("second", "Second", { list_position: 1 }),
      trek("annapurna", "Annapurna"),
      trek("first", "First", { list_position: 0 }),
    ];
    expect(treks.toSorted(byTrekListOrder).map((item) => item.main_slug)).toEqual(["first", "second", "popular", "annapurna", "zanskar"]);
  });

  it("keeps the same order for two treks with the same name", () => {
    const treks = [trek("b", "Same"), trek("a", "Same")];
    expect(treks.toSorted(byTrekListOrder).map((item) => item.main_slug)).toEqual(["a", "b"]);
  });
});
