import type { WebPageSeoOverrideRow } from "@ttn/site-data/database.types";
import { describe, expect, it } from "vitest";

import { toSitemapEntries } from "./sitemapRows";
import type { SitemapSource } from "./sitemapRows";

type Locale = "de" | "en";

const page = (slug: string, updated = "2026-11-20T10:00:00.000000+00:00", content: unknown = {}, locale: Locale = "de") =>
  ({ slug, locale, published_at: "2026-11-17T05:41:34.000000+00:00", updated_at: updated, content }) as SitemapSource["pages"][number];
const trek = (slug: string, updated_at: string, has_page: boolean, locale: Locale = "de", main_slug = slug) => ({ slug, main_slug, locale, updated_at, has_page });
const blog = (slug: string, published_on: string, locale: Locale = "de", main_slug = slug) => ({ slug, main_slug, locale, published_on, updated_on: null });

const source = (overrides: Partial<SitemapSource> = {}): SitemapSource => ({
  homeTrekSlug: "annapurna-circuit-trek",
  languages: ["de"],
  pages: [page("home"), page("about"), page("contact"), page("travel-guides"), page("terms", "2026-11-25T08:00:00Z", { lastUpdated: "2026-11-24" }), page("privacy"), page("impressum")],
  treks: [trek("annapurna-circuit-trek", "2026-11-25T16:00:46.365033+00:00", true), trek("mardi-himal-trek", "2026-11-21T09:00:00+00:00", true), trek("khopra-ridge-trek", "2026-11-21T09:00:00+00:00", false)],
  blogs: [blog("annapurna-circuit-kosten", "2026-11-25")],
  seoOverrides: [],
  ...overrides,
});

const override = (slug: string, fields: Partial<WebPageSeoOverrideRow>) => ({ page_kind: "guide", page_slug: slug, locale: "de", canonical_path: "", hide_from_google: false, ...fields }) as WebPageSeoOverrideRow;

describe("the sitemap", () => {
  it("lists Home, the fixed pages, the other treks with a page, the blogs and the listed legal pages, at their German addresses", () => {
    expect(toSitemapEntries(source()).map((entry) => entry.path)).toEqual(["/", "/ueber-uns", "/kontakt", "/blog", "/treks", "/mardi-himal-trek", "/annapurna-circuit-kosten", "/agb", "/datenschutz"]);
  });

  it("dates Home by its top or its main trek, whichever was saved last, and a legal page by its Last updated day", () => {
    const entries = toSitemapEntries(source());
    expect(entries.find((entry) => entry.path === "/")?.modified).toBe("2026-11-25T16:00:46Z");
    expect(entries.find((entry) => entry.path === "/agb")?.modified).toBe("2026-11-24");
    expect(entries.find((entry) => entry.path === "/annapurna-circuit-kosten")?.modified).toBe("2026-11-25");
  });

  it("leaves out a page hidden from Google and one naming another page as its main version", () => {
    const blogs = [...source().blogs, blog("alter-kosten-artikel", "2026-11-01")];
    const seoOverrides = [override("annapurna-circuit-kosten", { hide_from_google: true }), override("alter-kosten-artikel", { canonical_path: "/mardi-himal-trek" })];
    const paths = toSitemapEntries(source({ blogs, seoOverrides })).map((entry) => entry.path);
    expect(paths).not.toContain("/annapurna-circuit-kosten");
    expect(paths).not.toContain("/alter-kosten-artikel");
    expect(paths).toContain("/mardi-himal-trek");
  });

  it("lists English pages only where published in English, at English addresses, with each page's versions as hreflang alternates", () => {
    const english = source({
      languages: ["de", "en"],
      pages: [...source().pages, page("home", undefined, {}, "en"), page("about", undefined, {}, "en"), page("terms", undefined, {}, "en")],
      treks: [...source().treks, trek("annapurna-circuit-trek-en", "2026-11-26T00:00:00Z", true, "en", "annapurna-circuit-trek")],
      blogs: [...source().blogs, blog("annapurna-circuit-cost", "2026-11-26", "en", "annapurna-circuit-kosten")],
    });
    const entries = toSitemapEntries(english);
    const paths = entries.map((entry) => entry.path);
    expect(paths).toEqual(expect.arrayContaining(["/en", "/en/about", "/en/annapurna-circuit-cost", "/en/terms"]));
    // Contact, the blog list and Privacy aren't published in English, and Mardi Himal isn't translated.
    expect(paths.filter((path) => path.startsWith("/en/")).some((path) => path.includes("mardi") || ["/en/contact", "/en/blogs", "/en/privacy"].includes(path))).toBe(false);
    expect(entries.find((entry) => entry.path === "/ueber-uns")?.alternates).toEqual({ de: "/ueber-uns", en: "/en/about" });
    expect(entries.find((entry) => entry.path === "/en/annapurna-circuit-cost")?.alternates).toEqual({ de: "/annapurna-circuit-kosten", en: "/en/annapurna-circuit-cost" });
    expect(entries.find((entry) => entry.path === "/kontakt")?.alternates).toBeUndefined();
  });

  it("leaves English Home out until both its top and its main trek are published in English", () => {
    const paths = toSitemapEntries(source({ languages: ["de", "en"], pages: [...source().pages, page("home", undefined, {}, "en")] })).map((entry) => entry.path);
    expect(paths).not.toContain("/en");
  });
});
