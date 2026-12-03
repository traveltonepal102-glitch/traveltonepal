import type { WebTravelGuideRow } from "@ttn/site-data/database.types";
import { describe, expect, it } from "vitest";

import { featuredBlogSlug, toBlogListPosts } from "./blogsRows";

const row = (slug: string, extra: Partial<WebTravelGuideRow> = {}) =>
  ({ slug, title: slug, card_text: "Card", topic: "gear", published_on: "2026-10-25", is_featured: false, start_here_position: null, author_name: " Lena ", read_minutes: 6, region_slugs: [], cover_id: null, ...extra }) as unknown as WebTravelGuideRow;

describe("toBlogListPosts", () => {
  it("lists the newest first, with the author, reading time and date", () => {
    const posts = toBlogListPosts([row("old", { published_on: "2026-01-02" }), row("new")], "https://photos", "en");
    expect(posts.map((post) => post.slug)).toEqual(["new", "old"]);
    expect(posts[0]).toMatchObject({ author: "Lena", readMinutes: 6, publishedOn: "2026-10-25", dateLabel: "Oct 25, 2026", tag: "Gear and packing" });
  });
});

describe("featuredBlogSlug", () => {
  it("prefers the featured blog, then the first 'Start here' pick", () => {
    expect(featuredBlogSlug([row("a", { start_here_position: 1 }), row("b", { is_featured: true })])).toBe("b");
    expect(featuredBlogSlug([row("a", { start_here_position: 2 }), row("b", { start_here_position: 1 })])).toBe("b");
  });

  it("is null when nothing is picked", () => {
    expect(featuredBlogSlug([row("a")])).toBeNull();
  });
});
