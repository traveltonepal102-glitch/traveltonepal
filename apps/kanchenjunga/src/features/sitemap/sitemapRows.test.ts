import type { WebPageSeoOverrideRow } from "@ttn/site-data/database.types";
import { describe, expect, it } from "vitest";

import { toSitemapEntries } from "./sitemapRows";
import type { SitemapSource } from "./sitemapRows";

const page = (slug: string, updated = "2026-11-20T10:00:00.000000+00:00", content: unknown = {}, locale: "en" | "de" = "en") =>
  ({ slug, locale, published_at: "2026-11-17T05:41:34.000000+00:00", updated_at: updated, content }) as SitemapSource["pages"][number];
const trek = (slug: string, updated_at: string, has_page: boolean, locale: "en" | "de" = "en", main_slug = slug) => ({ slug, main_slug, locale, updated_at, has_page });
const blog = (slug: string, published_on: string, locale: "en" | "de" = "en", main_slug = slug) => ({ slug, main_slug, locale, published_on, updated_on: null });

const source = (overrides: Partial<SitemapSource> = {}): SitemapSource => ({
  homeTrekSlug: "kanchenjunga-base-camp",
  languages: ["en"],
  pages: [page("home"), page("about"), page("contact"), page("travel-guides"), page("terms", "2026-11-25T08:00:00Z", { lastUpdated: "2026-11-24" }), page("privacy")],
  treks: [trek("kanchenjunga-base-camp", "2026-11-25T16:00:46.365033+00:00", true), trek("lumba-sumba-pass-trek", "2026-11-21T09:00:00+00:00", true), trek("tilicho-lake-trek", "2026-11-21T09:00:00+00:00", false)],
  blogs: [blog("kanchenjunga-trek-cost", "2026-11-25")],
  seoOverrides: [],
  ...overrides,
});

const override = (slug: string, fields: Partial<WebPageSeoOverrideRow>) => ({ page_kind: "guide", page_slug: slug, locale: "en", canonical_path: "", hide_from_google: false, ...fields }) as WebPageSeoOverrideRow;

describe("the sitemap", () => {
  it("lists Home, the fixed pages, the other treks with a page, the blogs and the listed legal pages", () => {
    expect(toSitemapEntries(source()).map((entry) => entry.path)).toEqual(["/", "/about", "/contact", "/blogs", "/treks", "/lumba-sumba-pass-trek", "/kanchenjunga-trek-cost", "/terms", "/privacy"]);
  });

  it("lists only what the database has now: a deleted trek or blog is gone, a new one is there", () => {
    const paths = toSitemapEntries(source({ treks: [trek("kanchenjunga-base-camp", "2026-11-25T16:00:46Z", true)] })).map((entry) => entry.path);
    expect(paths).not.toContain("/lumba-sumba-pass-trek");
    expect(paths).toContain("/kanchenjunga-trek-cost");
  });

  it("dates Home by its top or its main trek, whichever was saved last, and a legal page by its Last updated day", () => {
    const entries = toSitemapEntries(source());
    expect(entries.find((entry) => entry.path === "/")?.modified).toBe("2026-11-25T16:00:46Z");
    expect(entries.find((entry) => entry.path === "/terms")?.modified).toBe("2026-11-24");
    expect(entries.find((entry) => entry.path === "/kanchenjunga-trek-cost")?.modified).toBe("2026-11-25");
  });

  it("leaves out a page hidden from Google and one naming another page as its main version", () => {
    const blogs = [...source().blogs, blog("old-cost-guide", "2026-11-01")];
    const seoOverrides = [override("kanchenjunga-trek-cost", { hide_from_google: true }), override("old-cost-guide", { canonical_path: "/lumba-sumba-pass-trek" })];
    const paths = toSitemapEntries(source({ blogs, seoOverrides })).map((entry) => entry.path);
    expect(paths).not.toContain("/kanchenjunga-trek-cost");
    expect(paths).not.toContain("/old-cost-guide");
    expect(paths).toContain("/lumba-sumba-pass-trek");
  });

  it("lists German pages only where published in German, with each page's versions as hreflang alternates", () => {
    const german = source({
      languages: ["en", "de"],
      pages: [...source().pages, page("home", undefined, {}, "de"), page("about", undefined, {}, "de"), page("terms", undefined, {}, "de")],
      treks: [...source().treks, trek("kanchenjunga-basislager-trek", "2026-11-26T00:00:00Z", true, "de", "kanchenjunga-base-camp")],
      blogs: [...source().blogs, blog("kanchenjunga-trek-kosten", "2026-11-26", "de", "kanchenjunga-trek-cost")],
    });
    const entries = toSitemapEntries(german);
    const paths = entries.map((entry) => entry.path);
    expect(paths).toEqual(expect.arrayContaining(["/de", "/de/ueber-uns", "/de/kanchenjunga-trek-kosten", "/de/agb"]));
    // Contact, the blog list and Privacy aren't published in German, and Lumba Sumba Pass isn't translated.
    expect(paths).not.toEqual(expect.arrayContaining(["/de/kontakt"]));
    expect(paths.filter((path) => path.startsWith("/de/")).some((path) => path.includes("lumba") || path === "/de/blog" || path === "/de/datenschutz")).toBe(false);
    expect(entries.find((entry) => entry.path === "/about")?.alternates).toEqual({ en: "/about", de: "/de/ueber-uns" });
    expect(entries.find((entry) => entry.path === "/de/kanchenjunga-trek-kosten")?.alternates).toEqual({ en: "/kanchenjunga-trek-cost", de: "/de/kanchenjunga-trek-kosten" });
    expect(entries.find((entry) => entry.path === "/contact")?.alternates).toBeUndefined();
  });

  it("leaves German Home out until both its top and its main trek are published in German", () => {
    const paths = toSitemapEntries(source({ languages: ["en", "de"], pages: [...source().pages, page("home", undefined, {}, "de")] })).map((entry) => entry.path);
    expect(paths).not.toContain("/de");
  });
});
