import { describe, expect, it } from "vitest";

import { languageName } from "./languageNames";

describe("languageName", () => {
  it("writes the languages typed in English in German on a German page", () => {
    expect(["English", "Nepali", "japanese", " German "].map((name) => languageName(name, "de"))).toEqual(["Englisch", "Nepali", "Japanisch", "Deutsch"]);
  });

  it("writes them in English on an English page", () => {
    expect(["english", " Japanese ", "german"].map((name) => languageName(name, "en"))).toEqual(["English", "Japanese", "German"]);
  });

  it("keeps a name it doesn't know as typed", () => {
    expect(languageName("Gurung", "de")).toBe("Gurung");
    expect(languageName(" Gurung", "en")).toBe("Gurung");
  });
});
