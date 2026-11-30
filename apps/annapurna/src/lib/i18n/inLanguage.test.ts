import { describe, expect, it } from "vitest";

import { pickLanguage, readLanguagesFor } from "./inLanguage";

const rows = [
  { locale: "de", main_slug: "annapurna-circuit-trek", slug: "annapurna-circuit-trek" },
  { locale: "de", main_slug: "mardi-himal-trek", slug: "mardi-himal-trek" },
  { locale: "en", main_slug: "mardi-himal-trek", slug: "mardi-himal-trek-en" },
];

describe("pickLanguage", () => {
  it("takes the language's row where there is one, else the main language's (German), in the main order", () => {
    expect(pickLanguage(rows, "en", (row) => row.main_slug).map((row) => `${row.locale}:${row.slug}`)).toEqual(["de:annapurna-circuit-trek", "en:mardi-himal-trek-en"]);
  });

  it("takes only the main language's rows for German", () => {
    expect(pickLanguage(rows, "de", (row) => row.main_slug)).toHaveLength(2);
  });

  it("reads the page's language and the main one", () => {
    expect(readLanguagesFor("en")).toEqual(["en", "de"]);
    expect(readLanguagesFor("de")).toEqual(["de"]);
  });
});
