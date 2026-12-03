import { describe, expect, it } from "vitest";

import { regionName } from "./regionName";

describe("regionName", () => {
  it("writes an English region name the German way on a German page", () => {
    expect(regionName("Everest Region", "de")).toBe("Everest-Region");
    expect(regionName("Solu region ", "de")).toBe("Solu-Region");
  });

  it("keeps a name without the word Region", () => {
    expect(regionName("Khumbu", "de")).toBe("Khumbu");
  });

  it("keeps the name as typed on an English page", () => {
    expect(regionName(" Everest Region ", "en")).toBe("Everest Region");
  });
});
