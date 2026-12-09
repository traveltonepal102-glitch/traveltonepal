import type { WebReviewRow, WebSitePageRow, WebTravelGuideRow } from "@ttn/site-data/database.types";
import { describe, expect, it } from "vitest";

import { toAllGuides, toHomeReviews, toHomeTop, toTrekPageGuides } from "./homeRows";

const pageRow = (content: unknown) =>
  ({ eyebrow: " Season ", heading: "Manaslu Circuit", intro: "Intro", content, cover_id: "p1", cover_variant_widths: [400], cover_file_name: "manaslu", cover_placeholder: "", cover_place: "" }) as unknown as WebSitePageRow;

describe("the top of the home page", () => {
  it("reads the admin's words and the photo's description", () => {
    const top = toHomeTop(pageRow({ photoAlt: "Manaslu at sunrise", buttonLabel: "Plan it", secondLabel: "See days" }), "https://photos", "de");
    expect(top).toMatchObject({ eyebrow: "Season", buttonLabel: "Plan it", secondLabel: "See days", photo: { alt: "Manaslu at sunrise", src: "https://photos/p1" } });
  });

  it("has a default WhatsApp button, however broken the content", () => {
    expect(toHomeTop(pageRow(null), "https://photos", "de")).toMatchObject({ buttonLabel: "Trek per WhatsApp planen", secondLabel: "" });
    expect(toHomeTop(pageRow(null), "https://photos", "en").buttonLabel).toBe("Plan my trek on WhatsApp");
  });
});

const review = (id: string, reviewed_on: string) => ({ id, reviewer_name: id, reviewed_on, rating: 5, quote: "Good", url: "https://g", photo_id: null, photo_variant_widths: null }) as unknown as WebReviewRow;

describe("reviews", () => {
  it("shows the newest six, saying how long ago", () => {
    const rows = ["2026-01-01", "2026-10-01", "2026-02-01", "2026-03-01", "2026-04-01", "2026-05-01", "2026-06-01"].map((day) => review(day, day));
    const shown = toHomeReviews(rows, "https://photos", new Date("2026-11-01T00:00:00Z"), "de");
    expect(shown).toHaveLength(6);
    expect(shown[0]).toMatchObject({ id: "2026-10-01", when: "vor einem Monat" });
    expect(shown.map((item) => item.id)).not.toContain("2026-01-01");
    expect(toHomeReviews(rows, "https://photos", new Date("2026-11-01T00:00:00Z"), "en")[0]?.when).toBe("a month ago");
  });

  it("names the business of a review that isn't the website's own (reviews are shared)", () => {
    const own = { ...review("Anna", "2026-10-01"), profile_name: "Annapurna Trekking", is_own_profile: true } as WebReviewRow;
    const other = { ...review("Pavla", "2026-09-01"), profile_name: "Trek Langtang Private Limited", is_own_profile: false } as WebReviewRow;
    const shown = toHomeReviews([own, other, review("Old view", "2026-08-01")], "https://photos", new Date("2026-11-01T00:00:00Z"), "de");
    expect(shown.map((item) => item.business)).toEqual([null, "Trek Langtang Private Limited", null]);
  });
});

const guide = (slug: string, published_on: string, is_featured = false, locale = "de") => ({ slug, main_slug: slug, locale, title: slug, card_text: "", topic: "planning", published_on, read_minutes: 4, is_featured, cover_id: null, cover_variant_widths: null, cover_alt: "" }) as unknown as WebTravelGuideRow;

describe("guides", () => {
  it("puts the featured guide first, then the newest", () => {
    const shown = toAllGuides([guide("old", "2026-01-01"), guide("new", "2026-09-01"), guide("featured", "2025-01-01", true)], "https://photos", "de");
    expect(shown.map((item) => item.slug)).toEqual(["featured", "new", "old"]);
    expect(shown[1].meta).toBe("1. Sept. 2026 · 4 Min. Lesezeit");
    expect(shown[1]).toMatchObject({ href: "/new", mainSlug: "new", language: "de", tag: "Planung" });
  });

  it("links a guide to its page in its own language: an English one under /en, a German one (not translated yet) without a prefix", () => {
    const [english] = toAllGuides([{ ...guide("cost", "2026-09-01", false, "en"), main_slug: "kosten" }], "https://photos", "en");
    expect(english).toMatchObject({ href: "/en/cost", mainSlug: "kosten", language: "en" });
    expect(english?.meta).toBe("Sep 1, 2026 · 4 min read");
    expect(english?.tag).toBe("Planning");
    expect(toAllGuides([guide("kosten", "2026-09-01")], "https://photos", "en")[0]).toMatchObject({ href: "/kosten", language: "de" });
  });

  const all = toAllGuides(
    ["a", "b", "c", "d", "e", "f"].map((slug, index) => guide(slug, `2026-0${9 - index}-01`, slug === "a")),
    "https://photos",
    "de",
  );
  const slugs = (guides: readonly { slug: string }[]) => guides.map((item) => item.slug);

  it("shows only the posts a trek picked, in its order, five at most", () => {
    expect(slugs(toTrekPageGuides(all, ["f", "c"]))).toEqual(["f", "c"]);
    expect(slugs(toTrekPageGuides(all, ["f", "e", "d", "c", "b", "a"]))).toEqual(["f", "e", "d", "c", "b"]);
    expect(slugs(toTrekPageGuides(all, ["unpublished", "c"]))).toEqual(["c"]);
  });

  it("finds a picked post by its main slug, whatever the page's language", () => {
    const translated = all.map((item) => (item.slug === "c" ? { ...item, slug: "c-en", href: "/en/c-en", language: "en" as const } : item));
    expect(slugs(toTrekPageGuides(translated, ["c"]))).toEqual(["c-en"]);
  });

  it("keeps the website's order without a pick, or with none that is published", () => {
    expect(slugs(toTrekPageGuides(all, []))).toEqual(["a", "b", "c", "d", "e"]);
    expect(slugs(toTrekPageGuides(all, ["unpublished"]))).toEqual(["a", "b", "c", "d", "e"]);
  });
});
