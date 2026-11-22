import { describe, expect, it } from "vitest";

import { blogsJsonLd, blogsListPageCount, blogsPageTitle } from "./seo";
import type { BlogsPageData } from "./types";

const data = {
  top: { seo: { title: "Blogs", description: "All of them" }, dates: { published: "2026-10-26", modified: "2026-11-01" } },
  guides: [{ slug: "first", title: "First" }, { slug: "second", title: "Second" }, { slug: "third", title: "Third" }],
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

describe("the 'Start here' blog", () => {
  const withFeatured = { ...data, featuredSlug: "second" } as BlogsPageData;

  it("comes first on page 1 and is never listed again", () => {
    const [page1] = blogsJsonLd(withFeatured, 1, 1)["@graph"];
    expect(JSON.stringify(page1)).toMatch(/"position":1,"name":"Second".*"position":2,"name":"First"/);
    const [page2] = blogsJsonLd(withFeatured, 2, 1)["@graph"];
    expect(JSON.stringify(page2)).toMatch(/"position":3,"name":"Third"/);
    expect(JSON.stringify(page2)).not.toContain("Second");
  });

  it("leaves the pages to the others", () => {
    expect(blogsListPageCount(withFeatured, 1)).toBe(2);
    expect(blogsListPageCount(data, 1)).toBe(3);
  });
});

describe("blogsPageTitle", () => {
  it("adds the page number after the first page", () => {
    expect(blogsPageTitle("Blogs", 1)).toBe("Blogs");
    expect(blogsPageTitle("Blogs", 3)).toBe("Blogs (page 3)");
  });
});
