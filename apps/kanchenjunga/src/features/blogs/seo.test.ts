import { describe, expect, it } from "vitest";

import { blogsJsonLd, blogsPageTitle } from "./seo";
import type { BlogsPageData } from "./types";

const data = {
  language: "en",
  top: { seo: { title: "Blogs", description: "All of them" }, dates: { published: "2026-10-26", modified: "2026-11-01" } },
  guides: [
    { slug: "first", href: "/first", title: "First" },
    { slug: "second", href: "/second", title: "Second" },
    { slug: "third", href: "/third", title: "Third" },
  ],
} as unknown as BlogsPageData;

describe("blogsJsonLd", () => {
  it("names the first page's blogs, in order, at the Blogs page's address", () => {
    const [page] = blogsJsonLd(data, 1, 2)["@graph"];
    expect(page["@type"]).toBe("CollectionPage");
    expect(JSON.stringify(page)).toMatch(/"url":"[^"]*\/blogs","name":"Blogs"/);
    expect(JSON.stringify(page)).toMatch(/"position":1,"name":"First","url":"[^"]*\/first".*"position":2,"name":"Second"/);
    expect(JSON.stringify(page)).not.toContain("Third");
  });

  it("names a later page's own blogs, numbered through the whole list, at that page's address", () => {
    const [page] = blogsJsonLd(data, 2, 2)["@graph"];
    expect(JSON.stringify(page)).toMatch(/"url":"[^"]*\/blogs\/page\/2","name":"Blogs \(page 2\)"/);
    expect(JSON.stringify(page)).toMatch(/"position":3,"name":"Third"/);
    expect(JSON.stringify(page)).not.toContain("First");
  });
});

describe("blogsJsonLd in German", () => {
  const german = { ...data, language: "de", guides: [{ slug: "erste", href: "/de/erste", title: "Erste" }, { slug: "second", href: "/second", title: "Second" }] } as unknown as BlogsPageData;

  it("is at the German address, in German, linking each blog in its own language", () => {
    const [page, breadcrumb] = blogsJsonLd(german, 2, 1)["@graph"];
    expect(page).toMatchObject({ url: expect.stringMatching(/\/de\/blog\/seite\/2$/), inLanguage: "de" });
    expect(JSON.stringify(page)).toMatch(/"name":"Second","url":"[^"]*\/second"/);
    expect(JSON.stringify(breadcrumb)).toMatch(/\/de\/blog"/);
    expect(breadcrumb).toMatchObject({ itemListElement: [{ name: "Startseite" }, { name: "Reiseplanung" }] });
    expect(page).toMatchObject({ name: "Blogs (Seite 2)" });
  });
});

describe("blogsPageTitle", () => {
  it("adds the page number after the first page", () => {
    expect(blogsPageTitle("Blogs", 1, "en")).toBe("Blogs");
    expect(blogsPageTitle("Blogs", 3, "en")).toBe("Blogs (page 3)");
  });

  it("says Seite in German", () => {
    expect(blogsPageTitle("Blog", 1, "de")).toBe("Blog");
    expect(blogsPageTitle("Blog", 2, "de")).toBe("Blog (Seite 2)");
  });
});
