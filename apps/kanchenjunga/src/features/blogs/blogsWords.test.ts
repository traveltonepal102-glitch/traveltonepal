import { describe, expect, it } from "vitest";

import { BLOGS_WORDS } from "./blogsWords";

describe("BLOGS_WORDS status", () => {
  it("counts the guides in English", () => {
    expect(BLOGS_WORDS.en.status({ total: 2, q: "permit", topic: "Planning", page: 1, pageCount: 1 })).toBe("2 guides match “permit” in Planning");
    expect(BLOGS_WORDS.en.status({ total: 1, q: "", page: 2, pageCount: 3 })).toBe("1 guide, page 2 of 3");
  });

  it("counts the articles in German", () => {
    expect(BLOGS_WORDS.de.status({ total: 2, q: "Permit", topic: "Planung", page: 1, pageCount: 1 })).toBe("2 Artikel zu „Permit“ im Thema „Planung“");
    expect(BLOGS_WORDS.de.status({ total: 12, q: "", page: 2, pageCount: 2 })).toBe("12 Artikel, Seite 2 von 2");
  });
});
