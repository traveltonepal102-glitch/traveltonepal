import { describe, expect, it } from "vitest";

import { treksFacts } from "./treksFacts";

const trek = (days: number | null, priceFromUsd: number | null, currency: "USD" | "EUR" = "USD") => ({ days, priceFromUsd, currency });

describe("treksFacts", () => {
  it("counts the treks, spans their days, takes the lowest price and says they are private", () => {
    expect(treksFacts([trek(8, 299), trek(3, 200), trek(16, 790)], "en")).toEqual([
      { value: "3", label: "treks" },
      { value: "3–16", label: "days" },
      { value: "US$ 200", label: "from, per person" },
      { value: "Private", label: "on the day you choose" },
    ]);
  });

  it("writes one trek and one length plainly, in German too", () => {
    expect(treksFacts([trek(8, 1280, "EUR")], "de")).toEqual([
      { value: "1", label: "Trek" },
      { value: "8", label: "Tage" },
      { value: "1.280 €", label: "ab, pro Person" },
      { value: "Privat", label: "am Tag Ihrer Wahl" },
    ]);
  });

  it("leaves out what the treks don't give, never compares currencies, and gives nothing without treks", () => {
    expect(treksFacts([trek(null, null), trek(null, 900, "EUR")], "en").map((fact) => fact.label)).toEqual(["treks", "on the day you choose"]);
    expect(treksFacts([], "en")).toEqual([]);
  });
});
