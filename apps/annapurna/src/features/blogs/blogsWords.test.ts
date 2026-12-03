import { describe, expect, it } from "vitest";

import { BLOGS_WORDS } from "./blogsWords";

const status = { total: 2, q: "permit", topic: "Planung", page: 1, pageCount: 1 };

describe("BLOGS_WORDS.status", () => {
  it("counts in German, as before", () => {
    expect(BLOGS_WORDS.de.status(status)).toBe("2 Artikel zu „permit“ im Thema „Planung“");
    expect(BLOGS_WORDS.de.status({ ...status, q: "", topic: undefined, page: 2, pageCount: 3 })).toBe("2 Artikel, Seite 2 von 3");
  });

  it("counts in English, one or many", () => {
    expect(BLOGS_WORDS.en.status({ ...status, topic: "Planning" })).toBe("2 blogs match “permit” in Planning");
    expect(BLOGS_WORDS.en.status({ ...status, total: 1, topic: undefined })).toBe("1 blog matches “permit”");
    expect(BLOGS_WORDS.en.status({ ...status, q: "", topic: undefined, page: 2, pageCount: 3 })).toBe("2 blogs, page 2 of 3");
  });
});
