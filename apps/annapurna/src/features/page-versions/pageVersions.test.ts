import { describe, expect, it } from "vitest";

import type { PageVersions } from "./pageVersions";
import { switchTarget, versionPaths } from "./pageVersions";

// German is this website's main language (no prefix); English lives under /en with English addresses.
const VERSIONS: PageVersions = {
  languages: ["de", "en"],
  homeTrekSlug: "annapurna-circuit-trek",
  pages: { home: ["de", "en"], about: ["de", "en"], contact: ["de"], "travel-guides": ["de"], terms: ["de", "en"] },
  treks: { "annapurna-circuit-trek": { de: "annapurna-circuit-trek", en: "annapurna-circuit-trek-en" }, "mardi-himal-trek": { de: "mardi-himal-trek" } },
  guides: { "annapurna-circuit-kosten": { de: "annapurna-circuit-kosten", en: "annapurna-circuit-cost" } },
};

describe("versionPaths", () => {
  it("gives each page's address in the languages it is published in, German without a prefix", () => {
    expect(versionPaths(VERSIONS, { kind: "home" })).toEqual({ de: "/", en: "/en" });
    expect(versionPaths(VERSIONS, { kind: "page", slug: "about", route: "about" })).toEqual({ de: "/ueber-uns", en: "/en/about" });
    expect(versionPaths(VERSIONS, { kind: "page", slug: "terms", route: "terms" })).toEqual({ de: "/agb", en: "/en/terms" });
    expect(versionPaths(VERSIONS, { kind: "page", slug: "contact", route: "contact" })).toEqual({ de: "/kontakt" });
    expect(versionPaths(VERSIONS, { kind: "blogs", page: 2 })).toEqual({ de: "/blog/seite/2" });
    expect(versionPaths(VERSIONS, { kind: "guide", mainSlug: "annapurna-circuit-kosten" })).toEqual({ de: "/annapurna-circuit-kosten", en: "/en/annapurna-circuit-cost" });
  });

  it("gives Google Home in English only once its main trek is published in English too, visitors once its top is", () => {
    const topOnly = { ...VERSIONS, treks: { "annapurna-circuit-trek": { de: "annapurna-circuit-trek" } } };
    expect(versionPaths(topOnly, { kind: "home" })).toEqual({ de: "/" });
    expect(versionPaths(topOnly, { kind: "home" }, { forGoogle: false })).toEqual({ de: "/", en: "/en" });
    expect(switchTarget(topOnly, "/", "en")).toBe("/en");
  });

  it("gives only German for a website with one language", () => {
    expect(versionPaths({ ...VERSIONS, languages: ["de"] }, { kind: "page", slug: "about", route: "about" })).toEqual({ de: "/ueber-uns" });
  });
});

describe("switchTarget", () => {
  it("leads to the same page in the other language, else to that language's home", () => {
    expect(switchTarget(VERSIONS, "/annapurna-circuit-kosten", "en")).toBe("/en/annapurna-circuit-cost");
    expect(switchTarget(VERSIONS, "/en/about", "de")).toBe("/ueber-uns");
    expect(switchTarget(VERSIONS, "/mardi-himal-trek", "en")).toBe("/en");
    expect(switchTarget(VERSIONS, "/gibt-es-nicht", "en")).toBe("/en");
  });

  it("finds a later page of the blog list by its number", () => {
    const withBlogs = { ...VERSIONS, pages: { ...VERSIONS.pages, "travel-guides": ["de" as const, "en" as const] } };
    expect(switchTarget(withBlogs, "/blog/seite/2", "en")).toBe("/en/blogs/page/2");
    expect(switchTarget(withBlogs, "/en/blogs/page/3", "de")).toBe("/blog/seite/3");
  });

  it("keeps the visitor on the page while the language has nothing published, and never leaves the website", () => {
    const noEnglish = { ...VERSIONS, pages: { ...VERSIONS.pages, home: ["de" as const] } };
    expect(switchTarget(noEnglish, "/mardi-himal-trek", "en")).toBe("/mardi-himal-trek");
    expect(switchTarget(noEnglish, "//evil.example/x", "en")).toBe("/");
  });
});
