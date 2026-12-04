import { describe, expect, it } from "vitest";

import { toTrailUpdate } from "./trailUpdate";

describe("toTrailUpdate", () => {
  it("shows the note with the day it was checked", () => {
    expect(toTrailUpdate(" The trail reopened after a new bridge at Syabrubesi. ", "2026-11-12", "en")).toEqual({ text: "The trail reopened after a new bridge at Syabrubesi.", checkedOn: "Nov 12, 2026" });
  });

  it("has no note without text, a day or not", () => {
    expect(toTrailUpdate("  ", "2026-11-12", "en")).toBeNull();
    expect(toTrailUpdate(undefined, null, "en")).toBeNull();
  });
});
