import { describe, expect, it } from "vitest";

import type { HomeTrekCard } from "@/features/home/types";

import { treksJsonLd } from "./treksJsonLd";

const treks = [
  { name: "Langtang Valley Trek", href: "/de/" },
  { name: "Tamang Heritage Trail", href: "/tamang-heritage-trek/" },
] as HomeTrekCard[];

describe("treksJsonLd", () => {
  it("names the treks in order at the English Treks page", () => {
    const [page, breadcrumb] = treksJsonLd(treks, "en")["@graph"];
    expect(page).toMatchObject({ url: expect.stringMatching(/[^e]\/treks\/$/), name: "Langtang treks: Langtang Valley, Gosaikunda and Tamang Heritage", inLanguage: "en" });
    expect(JSON.stringify(breadcrumb)).toMatch(/"name":"Home".*"name":"Treks"/);
  });

  it("is at the German address, in German, linking each trek where its page is", () => {
    const [page, breadcrumb] = treksJsonLd(treks, "de")["@graph"];
    expect(page).toMatchObject({ url: expect.stringMatching(/\/de\/treks\/$/), name: "Langtang-Treks: Langtang Valley, Gosaikunda und Tamang Heritage", inLanguage: "de" });
    expect(JSON.stringify(page)).toMatch(/"position":1,"name":"Langtang Valley Trek","url":"[^"]*\/de\/".*"position":2,"name":"Tamang Heritage Trail","url":"[^"]*\/tamang-heritage-trek\/"/);
    expect(JSON.stringify(breadcrumb)).toMatch(/"name":"Startseite","item":"[^"]*\/de\/"/);
  });
});
