import { describe, expect, it } from "vitest";

import type { Trek } from "../types";
import { toTrekOrderItems } from "./trekListOrder";

const trek = (id: string, extra: Partial<Trek> = {}) =>
  ({ id, name: id, status: "published", isPopular: false, days: 10, regionName: "Langtang", listPosition: null, photos: { cover: null }, ...extra }) as Trek;

describe("the treks in Order on the website", () => {
  it("lists the published treks, popular first, then A–Z, with their saved place", () => {
    const items = toTrekOrderItems([trek("Zanskar"), trek("Draft", { status: "draft" }), trek("Popular", { isPopular: true }), trek("Annapurna", { listPosition: 0 })], null);
    expect(items.map((item) => [item.id, item.listPosition])).toEqual([
      ["Popular", null],
      ["Annapurna", 0],
      ["Zanskar", null],
    ]);
    expect(items[0]?.detail).toBe("10 days · Langtang · Popular");
  });

  it("leaves out a region website's main trek, which always comes first there", () => {
    expect(toTrekOrderItems([trek("home"), trek("other")], "home").map((item) => item.id)).toEqual(["other"]);
  });
});
