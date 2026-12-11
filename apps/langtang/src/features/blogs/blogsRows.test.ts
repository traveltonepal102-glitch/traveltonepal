import type { WebTravelGuideRow } from "@ttn/site-data/database.types";
import { describe, expect, it } from "vitest";

import { initialsOf, pickFeatured, pickStartHere, toBlogListItems } from "./blogsRows";

const row = (slug: string, extra: Partial<WebTravelGuideRow> = {}) =>
  ({
    slug,
    main_slug: slug,
    locale: "en",
    title: `Guide ${slug}`,
    card_text: " The card ",
    topic: "planning",
    is_featured: false,
    start_here_position: null,
    published_on: "2026-02-15",
    updated_on: null,
    cover_alt: "",
    author_name: "Sandip Kshetri",
    region_slugs: [],
    read_minutes: 7,
    cover_id: null,
    ...extra,
  }) as unknown as WebTravelGuideRow;

describe("toBlogListItems", () => {
  it("lists the newest first, then A–Z, with the card's words, topic, author and read time", () => {
    const items = toBlogListItems([row("b"), row("a"), row("new", { published_on: "2026-08-14", topic: "gear" })], "https://photos", "en");
    expect(items.map((item) => item.slug)).toEqual(["new", "a", "b"]);
    expect(items[0]).toMatchObject({ text: "The card", tag: "Gear and packing", authorName: "Sandip Kshetri", readMinutes: 7, meta: "Aug 14, 2026 · 7 min read" });
    expect(items[0].image).toBeUndefined();
  });

  it("lists the guides pinned in the admin's order first, in that order, then the newest", () => {
    const items = toBlogListItems(
      [row("new", { published_on: "2026-08-14" }), row("second", { list_position: 1 }), row("old", { published_on: "2025-01-01" }), row("first", { published_on: "2024-05-01", list_position: 0 })],
      "https://photos",
      "en",
    );
    expect(items.map((item) => item.slug)).toEqual(["first", "second", "new", "old"]);
  });

  it("writes the topic and the date line in the page's language, and links a guide not translated yet to its English page", () => {
    const [german, english] = toBlogListItems([row("permits-de", { locale: "de", main_slug: "permits", published_on: "2026-08-14" }), row("gear", { topic: "gear" })], "", "de");
    expect(german).toMatchObject({ href: "/de/permits-de/", language: "de", tag: "Planung", meta: "14. Aug. 2026 · 7 Min. Lesezeit" });
    expect(english).toMatchObject({ href: "/gear/", language: "en", tag: "Ausrüstung und Packliste" });
  });
});

describe("pickStartHere", () => {
  const items = toBlogListItems([row("a"), row("b", { is_featured: true }), row("c"), row("d")], "https://photos", "en");

  it("takes the featured guide and then the newest when none has a place", () => {
    expect(pickStartHere(items).map((item) => item.slug)).toEqual(["b", "a", "c"]);
  });

  it("follows the admin's places when there are some", () => {
    const placed = toBlogListItems([row("a", { start_here_position: 2 }), row("b"), row("c", { start_here_position: 1 })], "https://photos", "en");
    expect(pickStartHere(placed).map((item) => item.slug)).toEqual(["c", "a"]);
  });
});

describe("pickFeatured", () => {
  it("takes the featured guide, else the newest, else nothing", () => {
    expect(pickFeatured(toBlogListItems([row("a"), row("b", { is_featured: true })], "", "en"))?.slug).toBe("b");
    expect(pickFeatured(toBlogListItems([row("a"), row("z", { published_on: "2026-09-01" })], "", "en"))?.slug).toBe("z");
    expect(pickFeatured([])).toBeUndefined();
  });
});

describe("initialsOf", () => {
  it("takes the first letters of the first two names", () => {
    expect(initialsOf("Sandip Kshetri")).toBe("SK");
    expect(initialsOf("  Trek  Langtang team ")).toBe("TL");
  });
});
