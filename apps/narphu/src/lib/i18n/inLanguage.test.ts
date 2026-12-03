import { describe, expect, it } from "vitest";

import { pickLanguage, readLanguagesFor } from "./inLanguage";

const rows = [
  { locale: "en", main_slug: "nar-phu-valley-trek", slug: "nar-phu-valley-trek" },
  { locale: "en", main_slug: "annapurna-circuit-trek", slug: "annapurna-circuit-trek" },
  { locale: "de", main_slug: "annapurna-circuit-trek", slug: "annapurna-circuit" },
];

describe("pickLanguage", () => {
  it("takes the language's row where there is one, else the main language's, in the main order", () => {
    expect(pickLanguage(rows, "de", (row) => row.main_slug).map((row) => `${row.locale}:${row.slug}`)).toEqual(["en:nar-phu-valley-trek", "de:annapurna-circuit"]);
  });

  it("takes only the main language's rows for the main language", () => {
    expect(pickLanguage(rows, "en", (row) => row.main_slug)).toHaveLength(2);
  });

  it("reads the page's language and the main one", () => {
    expect(readLanguagesFor("de")).toEqual(["de", "en"]);
    expect(readLanguagesFor("en")).toEqual(["en"]);
  });
});
