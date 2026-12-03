import { describe, expect, it } from "vitest";

import type { PageVersions } from "./pageVersions";
import { switchTarget, versionPaths } from "./pageVersions";

// German is this website's main language (no prefix); English lives under /en with English addresses.
const VERSIONS: PageVersions = {
  languages: ["de", "en"],
  homeTrekSlug: "everest-base-camp-trek",
  pages: { home: ["de", "en"], about: ["de", "en"], contact: ["de"], "travel-guides": ["de"], terms: ["de", "en"] },
  treks: { "everest-base-camp-trek": { de: "everest-base-camp-trek", en: "everest-base-camp-trek-en" }, "gokyo-seen-trek": { de: "gokyo-seen-trek" } },
  guides: { "everest-base-camp-kosten": { de: "everest-base-camp-kosten", en: "everest-base-camp-cost" } },
};

describe("versionPaths", () => {
  it("gives each page's address in the languages it is published in, German without a prefix", () => {
    expect(versionPaths(VERSIONS, { kind: "home" })).toEqual({ de: "/", en: "/en" });
    expect(versionPaths(VERSIONS, { kind: "page", slug: "about", route: "about" })).toEqual({ de: "/ueber-uns", en: "/en/about" });
    expect(versionPaths(VERSIONS, { kind: "page", slug: "terms", route: "terms" })).toEqual({ de: "/agb", en: "/en/terms" });
    expect(versionPaths(VERSIONS, { kind: "page", slug: "contact", route: "contact" })).toEqual({ de: "/kontakt" });
    expect(versionPaths(VERSIONS, { kind: "blogs", page: 2 })).toEqual({ de: "/blog/seite/2" });
    expect(versionPaths(VERSIONS, { kind: "list", route: "newsletterConfirmed" })).toEqual({ de: "/newsletter/bestaetigt", en: "/en/newsletter/confirmed" });
    expect(versionPaths(VERSIONS, { kind: "guide", mainSlug: "everest-base-camp-kosten" })).toEqual({ de: "/everest-base-camp-kosten", en: "/en/everest-base-camp-cost" });
  });

  it("gives Google Home in English only once its main trek is published in English too, visitors once its top is", () => {
    const topOnly = { ...VERSIONS, treks: { "everest-base-camp-trek": { de: "everest-base-camp-trek" } } };
    expect(versionPaths(topOnly, { kind: "home" })).toEqual({ de: "/" });
    expect(versionPaths(topOnly, { kind: "home" }, { forGoogle: false })).toEqual({ de: "/", en: "/en" });
    expect(switchTarget(topOnly, "/", "en")).toBe("/en");
  });

  it("gives only German for a website with one language", () => {
    expect(versionPaths({ ...VERSIONS, languages: ["de"] }, { kind: "page", slug: "about", route: "about" })).toEqual({ de: "/ueber-uns" });
    expect(versionPaths({ ...VERSIONS, languages: ["de"] }, { kind: "list", route: "newsletterConfirmed" })).toEqual({ de: "/newsletter/bestaetigt" });
  });
});

describe("switchTarget", () => {
  it("leads to the same page in the other language, else to that language's home", () => {
    expect(switchTarget(VERSIONS, "/everest-base-camp-kosten", "en")).toBe("/en/everest-base-camp-cost");
    expect(switchTarget(VERSIONS, "/en/about", "de")).toBe("/ueber-uns");
    expect(switchTarget(VERSIONS, "/gokyo-seen-trek", "en")).toBe("/en");
    expect(switchTarget(VERSIONS, "/gibt-es-nicht", "en")).toBe("/en");
  });

  it("finds a later page of the blog list by its number", () => {
    const withBlogs = { ...VERSIONS, pages: { ...VERSIONS.pages, "travel-guides": ["de" as const, "en" as const] } };
    expect(switchTarget(withBlogs, "/blog/seite/2", "en")).toBe("/en/blogs/page/2");
    expect(switchTarget(withBlogs, "/en/blogs/page/3", "de")).toBe("/blog/seite/3");
  });

  it("keeps the visitor on the page while the language has nothing published, and never leaves the website", () => {
    const noEnglish = { ...VERSIONS, pages: { ...VERSIONS.pages, home: ["de" as const] } };
    expect(switchTarget(noEnglish, "/gokyo-seen-trek", "en")).toBe("/gokyo-seen-trek");
    expect(switchTarget(noEnglish, "//evil.example/x", "en")).toBe("/");
  });
});
