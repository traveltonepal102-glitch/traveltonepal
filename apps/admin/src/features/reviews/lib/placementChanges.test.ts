import { describe, expect, it } from "vitest";

import { placementChanges } from "./placementChanges";

const SITES = ["ttn", "langtang", "mardi"];

describe("placementChanges", () => {
  it("is nothing when no tick changed, e.g. only a typo was fixed", () => {
    const shown = [{ siteId: "langtang", trekIds: ["a", "b"] }];
    expect(placementChanges(shown, shown, SITES)).toEqual([]);
  });

  it("lists a website ticked, unticked, or whose treks changed, leaving the others alone", () => {
    const loaded = [
      { siteId: "ttn", trekIds: [] },
      { siteId: "langtang", trekIds: ["a"] },
    ];
    const now = [
      { siteId: "langtang", trekIds: ["a", "b"] },
      { siteId: "mardi", trekIds: [] },
    ];
    expect(placementChanges(loaded, now, SITES)).toEqual([
      { siteId: "ttn", isShown: false, trekIds: [] },
      { siteId: "langtang", isShown: true, trekIds: ["a", "b"] },
      { siteId: "mardi", isShown: true, trekIds: [] },
    ]);
  });

  it("counts a new order of the treks, as the first is the main one", () => {
    expect(placementChanges([{ siteId: "langtang", trekIds: ["a", "b"] }], [{ siteId: "langtang", trekIds: ["b", "a"] }], SITES)).toEqual([
      { siteId: "langtang", isShown: true, trekIds: ["b", "a"] },
    ]);
  });

  it("ignores a website that doesn't exist", () => {
    expect(placementChanges([], [{ siteId: "nowhere", trekIds: [] }], SITES)).toEqual([]);
  });
});
