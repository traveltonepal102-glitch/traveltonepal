import { describe, expect, it } from "vitest";

import { formatAltitude, formatDays, formatPrice, formatPriceRange, formatUsd, formatUsdCode } from "./format";

describe("prices in each language and currency", () => {
  it("writes dollars as before in English", () => {
    expect(formatUsd(1280)).toBe("$1,280");
    expect(formatPrice(1450)).toBe("US$ 1,450");
    expect(formatUsdCode(1450)).toBe("USD 1,450");
  });

  it("writes euros the English way on an English page", () => {
    expect(formatUsd(1280, "en", "EUR")).toBe("€1,280");
  });
});

describe("formatPriceRange", () => {
  it("puts one sign where the language writes it", () => {
    expect(formatPriceRange(15, 25)).toBe("US$ 15–25");
    expect(formatPriceRange(14, 23, "de", "EUR")).toBe("14–23 €");
    expect(formatPriceRange(14, 23, "en", "EUR")).toBe("€14–23");
  });
});

describe("numbers and days", () => {
  it("follows the language", () => {
    expect(formatAltitude(5106, "de")).toBe("5.106 m");
    expect(formatDays(8, "de")).toBe("8 Tage");
    expect(formatDays(1)).toBe("1 day");
  });
});

describe("the formats in German", () => {
  it("writes prices, altitudes, days and dates the German way", () => {
    expect(formatPrice(1450, "de")).toBe("US$ 1.450");
    expect(formatPrice(1450, "de", "EUR")).toBe("1.450 €");
    expect(formatPriceRange(14, 23, "de", "EUR")).toBe("14–23 €");
    expect(formatAltitude(3165, "de")).toBe("3.165 m");
    expect(formatDays(7, "de")).toBe("7 Tage");
    expect(formatDays(1, "de")).toBe("1 Tag");
  });
});
