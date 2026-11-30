import { describe, expect, it } from "vitest";

import { BLOGS_WORDS } from "./blogsWords";

describe("BLOGS_WORDS status", () => {
  it("counts the posts in English", () => {
    expect(BLOGS_WORDS.en.status({ total: 2, q: "permit", topic: "Planning", page: 1, pageCount: 1, isNarrowed: true })).toBe("2 posts match “permit” in Planning");
    expect(BLOGS_WORDS.en.status({ total: 1, q: "", topic: "Planning", page: 1, pageCount: 1, isNarrowed: true })).toBe("1 post in Planning");
    expect(BLOGS_WORDS.en.status({ total: 20, q: "", page: 2, pageCount: 3, isNarrowed: false })).toBe("20 posts · page 2 of 3");
    expect(BLOGS_WORDS.en.status({ total: 4, q: "", page: 1, pageCount: 1, isNarrowed: false })).toBe("4 posts");
  });

  it("counts the articles in German", () => {
    expect(BLOGS_WORDS.de.status({ total: 2, q: "Permit", topic: "Planung", page: 1, pageCount: 1, isNarrowed: true })).toBe("2 Artikel zu „Permit“ im Thema „Planung“");
    expect(BLOGS_WORDS.de.status({ total: 20, q: "", page: 2, pageCount: 3, isNarrowed: false })).toBe("20 Artikel · Seite 2 von 3");
    expect(BLOGS_WORDS.de.status({ total: 1, q: "", page: 1, pageCount: 1, isNarrowed: false })).toBe("1 Artikel");
  });
});
