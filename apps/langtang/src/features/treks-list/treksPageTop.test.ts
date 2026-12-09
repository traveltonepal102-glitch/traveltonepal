import type { WebSitePageRow } from "@ttn/site-data/database.types";
import { describe, expect, it } from "vitest";

import { toTreksPageTop } from "./treksPageTop";
import { TREKS_PAGE } from "./treksPageWords";

const row = (overrides: Partial<WebSitePageRow> = {}) =>
  ({
    locale: "en",
    eyebrow: " Langtang · Nepal ",
    heading: " All {treks} Langtang treks ",
    intro: " Pick one of our {treks} treks. ",
    seo_title: "",
    seo_description: "",
    share_id: null,
    cover_id: null,
    published_at: "2026-12-09T00:00:00Z",
    updated_at: "2026-12-09T00:00:00Z",
    ...overrides,
  }) as unknown as WebSitePageRow;

describe("the Treks page's top", () => {
  it("takes the words typed in Pages, with {treks} as the number of treks", () => {
    const top = toTreksPageTop(row(), "en", "https://photos.example", 3);
    expect(top).toMatchObject({ eyebrow: "Langtang · Nepal", heading: "All 3 Langtang treks", intro: "Pick one of our 3 treks." });
    // A blank Google title and description take the page's own words; the title then gets the website's name after it.
    expect(top.seo).toMatchObject({ title: "All 3 Langtang treks", isTitleTyped: false, description: "Pick one of our 3 treks." });
  });

  it("shows a typed Google title exactly as typed", () => {
    expect(toTreksPageTop(row({ seo_title: "Langtang treks ({treks})", seo_description: "All of them." }), "en", "", 2).seo).toMatchObject({
      title: "Langtang treks (2)",
      isTitleTyped: true,
      description: "All of them.",
    });
  });

  it("keeps the website's own words in a language Pages has no text in yet, and without a row", () => {
    const german = toTreksPageTop(row({ locale: "en" }), "de", "", 3);
    expect(german).toMatchObject({ heading: TREKS_PAGE.de.heading, intro: TREKS_PAGE.de.intro, seo: { title: TREKS_PAGE.de.seoTitle } });
    expect(toTreksPageTop(undefined, "en", "", 3)).toMatchObject({ eyebrow: TREKS_PAGE.en.eyebrow, heading: TREKS_PAGE.en.heading });
  });
});
