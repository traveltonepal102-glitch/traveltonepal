import { describe, expect, it } from "vitest";

import { blogsJsonLd, blogsPageTitle } from "./seo";
import type { BlogsPageData } from "./types";

const data = {
  language: "de",
  top: { seo: { title: "Blog", description: "All of them" }, dates: { published: "2026-10-26", modified: "2026-11-01" } },
  guides: [
    { slug: "first", href: "/first", title: "First" },
    { slug: "second", href: "/second", title: "Second" },
    { slug: "third", href: "/third", title: "Third" },
  ],
} as unknown as BlogsPageData;

describe("blogsJsonLd", () => {
  it("names the first page's blogs, in order, at the Blog page's address", () => {
    const [page] = blogsJsonLd(data, 1, 2)["@graph"];
    expect(page["@type"]).toBe("CollectionPage");
    expect(JSON.stringify(page)).toMatch(/"url":"[^"]*\/blog","name":"Blog"/);
    expect(JSON.stringify(page)).toMatch(/"position":1,"name":"First","url":"[^"]*\/first".*"position":2,"name":"Second"/);
    expect(JSON.stringify(page)).not.toContain("Third");
  });

  it("names a later page's own blogs, numbered through the whole list, at that page's address", () => {
    const [page] = blogsJsonLd(data, 2, 2)["@graph"];
    expect(JSON.stringify(page)).toMatch(/"url":"[^"]*\/blog\/seite\/2","name":"Blog \(Seite 2\)"/);
    expect(JSON.stringify(page)).toMatch(/"position":3,"name":"Third"/);
    expect(JSON.stringify(page)).not.toContain("First");
  });

  it("is at the English list's address, its blogs at their own addresses (an untranslated one in German)", () => {
    const english = { ...data, language: "en", guides: [{ slug: "first-en", href: "/en/first-en", title: "First" }, ...data.guides.slice(1)] } as BlogsPageData;
    const [page] = blogsJsonLd(english, 2, 1)["@graph"];
    expect(JSON.stringify(page)).toMatch(/"url":"[^"]*\/en\/blogs\/page\/2"/);
    expect(JSON.stringify(page)).toContain('"inLanguage":"en"');
    expect(JSON.stringify(blogsJsonLd(english, 1, 1)["@graph"][0])).toMatch(/"url":"[^"]*\/en\/first-en"/);
  });

  it("names the breadcrumb and a later page in the page's language", () => {
    const [german, germanCrumbs] = blogsJsonLd(data, 2, 2)["@graph"];
    expect(germanCrumbs).toMatchObject({ itemListElement: [{ name: "Startseite" }, { name: "Blog" }] });
    expect(german).toMatchObject({ name: "Blog (Seite 2)" });
    const [english, englishCrumbs] = blogsJsonLd({ ...data, language: "en", top: { ...data.top, seo: { ...data.top.seo, title: "Blogs" } } }, 2, 2)["@graph"];
    expect(englishCrumbs).toMatchObject({ itemListElement: [{ name: "Home" }, { name: "Blogs" }] });
    expect(english).toMatchObject({ name: "Blogs (page 2)" });
  });
});

describe("blogsPageTitle", () => {
  it("adds the page number after the first page", () => {
    expect(blogsPageTitle("Blog", 1, "de")).toBe("Blog");
    expect(blogsPageTitle("Blog", 3, "de")).toBe("Blog (Seite 3)");
    expect(blogsPageTitle("Blogs", 1, "en")).toBe("Blogs");
    expect(blogsPageTitle("Blogs", 3, "en")).toBe("Blogs (page 3)");
  });
});
