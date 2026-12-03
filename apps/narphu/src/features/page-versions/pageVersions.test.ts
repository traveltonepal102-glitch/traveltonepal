import { describe, expect, it } from "vitest";

import type { PageVersions } from "./pageVersions";
import { switchTarget, versionPaths } from "./pageVersions";

const VERSIONS: PageVersions = {
  languages: ["en", "de"],
  homeTrekSlug: "nar-phu-valley-trek",
  pages: { home: ["en", "de"], about: ["en", "de"], contact: ["en"], "travel-guides": ["en"] },
  treks: { "nar-phu-valley-trek": { en: "nar-phu-valley-trek", de: "nar-phu-tal-trek" }, "annapurna-circuit-trek": { en: "annapurna-circuit-trek" } },
  guides: { "nar-phu-trek-difficulty": { en: "nar-phu-trek-difficulty", de: "nar-phu-trek-schwierigkeit" } },
};

describe("versionPaths", () => {
  it("gives each page's address in the languages it is published in", () => {
    expect(versionPaths(VERSIONS, { kind: "home" })).toEqual({ en: "/", de: "/de" });
    expect(versionPaths(VERSIONS, { kind: "page", slug: "about", route: "about" })).toEqual({ en: "/about", de: "/de/ueber-uns" });
    expect(versionPaths(VERSIONS, { kind: "page", slug: "contact", route: "contact" })).toEqual({ en: "/contact" });
    expect(versionPaths(VERSIONS, { kind: "blogs", page: 2 })).toEqual({ en: "/blogs/page/2" });
    expect(versionPaths(VERSIONS, { kind: "list", route: "newsletterConfirmed" })).toEqual({ en: "/newsletter/confirmed", de: "/de/newsletter/confirmed" });
    expect(versionPaths(VERSIONS, { kind: "guide", mainSlug: "nar-phu-trek-difficulty" })).toEqual({ en: "/nar-phu-trek-difficulty", de: "/de/nar-phu-trek-schwierigkeit" });
  });

  it("gives Google Home in a language only once its main trek is published in it too, visitors once its top is", () => {
    const topOnly = { ...VERSIONS, treks: { "nar-phu-valley-trek": { en: "nar-phu-valley-trek" } } };
    expect(versionPaths(topOnly, { kind: "home" })).toEqual({ en: "/" });
    expect(versionPaths(topOnly, { kind: "home" }, { forGoogle: false })).toEqual({ en: "/", de: "/de" });
    expect(switchTarget(topOnly, "/", "de")).toBe("/de");
  });

  it("gives only the main language for a website with one", () => {
    expect(versionPaths({ ...VERSIONS, languages: ["en"] }, { kind: "list", route: "newsletterConfirmed" })).toEqual({ en: "/newsletter/confirmed" });
  });
});

describe("switchTarget", () => {
  it("leads to the same page in the other language, else to that language's home", () => {
    expect(switchTarget(VERSIONS, "/nar-phu-trek-difficulty", "de")).toBe("/de/nar-phu-trek-schwierigkeit");
    expect(switchTarget(VERSIONS, "/de/ueber-uns", "en")).toBe("/about");
    expect(switchTarget(VERSIONS, "/annapurna-circuit-trek", "de")).toBe("/de");
    expect(switchTarget(VERSIONS, "/no-such-page", "de")).toBe("/de");
  });

  it("finds a later page of the blog list by its number", () => {
    const withBlogs = { ...VERSIONS, pages: { ...VERSIONS.pages, "travel-guides": ["en" as const, "de" as const] } };
    expect(switchTarget(withBlogs, "/blogs/page/2", "de")).toBe("/de/blog/seite/2");
    expect(switchTarget(withBlogs, "/de/blog/seite/3", "en")).toBe("/blogs/page/3");
  });

  it("keeps the visitor on the page while the language has nothing published, and never leaves the website", () => {
    const noGerman = { ...VERSIONS, pages: { ...VERSIONS.pages, home: ["en" as const] } };
    expect(switchTarget(noGerman, "/annapurna-circuit-trek", "de")).toBe("/annapurna-circuit-trek");
    expect(switchTarget(noGerman, "//evil.example/x", "de")).toBe("/");
  });
});
