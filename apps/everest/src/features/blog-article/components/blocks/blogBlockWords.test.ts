import { describe, expect, it } from "vitest";

import { BLOG_BLOCK_WORDS } from "./blogBlockWords";

describe("BLOG_BLOCK_WORDS", () => {
  it("names a frame and its button the German way, keeping the service's name", () => {
    expect(BLOG_BLOCK_WORDS.de.frame({ name: "Komoot", kind: "map" })).toBe("Komoot-Karte");
    expect(BLOG_BLOCK_WORDS.de.loadFrame({ name: "Vimeo", kind: "video" })).toBe("Vimeo-Video laden");
    expect(BLOG_BLOCK_WORDS.de.loadFrame({ name: "example.com", kind: "content" })).toBe("Inhalt von example.com laden");
  });

  it("and the English way", () => {
    expect(BLOG_BLOCK_WORDS.en.frame({ name: "Komoot", kind: "map" })).toBe("Komoot map");
    expect(BLOG_BLOCK_WORDS.en.loadFrame({ name: "example.com", kind: "content" })).toBe("Load content from example.com");
  });

  it("speaks du in German and quotes each language's way", () => {
    expect(BLOG_BLOCK_WORDS.de.playConnects).toContain("deine IP-Adresse");
    expect(BLOG_BLOCK_WORDS.de.quoteMarks).toEqual(["„", "“"]);
    expect(BLOG_BLOCK_WORDS.en.quoteMarks).toEqual(["“", "”"]);
  });
});
