import type { WebPageSeoOverrideRow } from "@ttn/site-data/database.types";
import { describe, expect, it } from "vitest";

import { toSitemapEntries } from "./sitemapRows";
import type { SitemapSource } from "./sitemapRows";

const page = (slug: string, updated = "2026-11-20T10:00:00.000000+00:00", content: unknown = {}) => ({ slug, published_at: "2026-11-17T05:41:34.000000+00:00", updated_at: updated, content }) as SitemapSource["pages"][number];

const source = (overrides: Partial<SitemapSource> = {}): SitemapSource => ({
  homeTrekSlug: "everest-base-camp-trek",
  pages: [page("home"), page("about"), page("contact"), page("travel-guides"), page("terms", "2026-11-25T08:00:00Z", { lastUpdated: "2026-11-24" }), page("privacy")],
  treks: [
    { slug: "everest-base-camp-trek", updated_at: "2026-11-25T16:00:46.365033+00:00", has_page: true },
    { slug: "gokyo-seen-trek", updated_at: "2026-11-21T09:00:00+00:00", has_page: true },
    { slug: "pikey-peak-trek", updated_at: "2026-11-21T09:00:00+00:00", has_page: false },
  ],
  blogs: [{ slug: "everest-base-camp-kosten", published_on: "2026-11-25", updated_on: null }],
  seoOverrides: [],
  ...overrides,
});

const override = (slug: string, fields: Partial<WebPageSeoOverrideRow>) => ({ page_kind: "guide", page_slug: slug, canonical_path: "", hide_from_google: false, ...fields }) as WebPageSeoOverrideRow;

describe("the sitemap", () => {
  it("lists Home, the fixed pages, the other treks with a page, the blogs and the listed legal pages", () => {
    expect(toSitemapEntries(source()).map((entry) => entry.path)).toEqual(["/", "/ueber-uns", "/kontakt", "/blog", "/gokyo-seen-trek", "/everest-base-camp-kosten", "/datenschutz", "/agb"]);
  });

  it("lists only what the database has now: a deleted trek or blog is gone, a new one is there", () => {
    const paths = toSitemapEntries(source({ treks: [{ slug: "everest-base-camp-trek", updated_at: "2026-11-25T16:00:46Z", has_page: true }] })).map((entry) => entry.path);
    expect(paths).not.toContain("/gokyo-seen-trek");
    expect(paths).toContain("/everest-base-camp-kosten");
  });

  it("dates Home by its top or its main trek, whichever was saved last, and a legal page by its Last updated day", () => {
    const entries = toSitemapEntries(source());
    expect(entries.find((entry) => entry.path === "/")?.modified).toBe("2026-11-25T16:00:46Z");
    expect(entries.find((entry) => entry.path === "/agb")?.modified).toBe("2026-11-24");
    expect(entries.find((entry) => entry.path === "/everest-base-camp-kosten")?.modified).toBe("2026-11-25");
  });

  it("leaves out a page hidden from Google and one naming another page as its main version", () => {
    const blogs = [...source().blogs, { slug: "alte-kosten", published_on: "2026-11-01", updated_on: null }];
    const seoOverrides = [override("everest-base-camp-kosten", { hide_from_google: true }), override("alte-kosten", { canonical_path: "/gokyo-seen-trek" })];
    const paths = toSitemapEntries(source({ blogs, seoOverrides })).map((entry) => entry.path);
    expect(paths).not.toContain("/everest-base-camp-kosten");
    expect(paths).not.toContain("/alte-kosten");
    expect(paths).toContain("/gokyo-seen-trek");
  });
});
