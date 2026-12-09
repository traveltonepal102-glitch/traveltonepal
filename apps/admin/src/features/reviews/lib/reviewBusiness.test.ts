import { describe, expect, it } from "vitest";

import { businessNameOf } from "./reviewBusiness";

const WEBSITES = [
  { id: "langtang", name: "Trek Langtang", businessName: "Trek Langtang Private Limited" },
  { id: "mardi", name: "Mardi Trekking", businessName: null },
];

describe("businessNameOf", () => {
  it("names the website's Google business, else the website, else its id", () => {
    expect(businessNameOf(WEBSITES, "langtang")).toBe("Trek Langtang Private Limited");
    expect(businessNameOf(WEBSITES, "mardi")).toBe("Mardi Trekking");
    expect(businessNameOf(WEBSITES, "gone")).toBe("gone");
  });
});
