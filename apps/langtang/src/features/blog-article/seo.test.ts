import { describe, expect, it } from "vitest";

import { blogJsonLd, blogMetadata } from "./seo";
import type { BlogArticle } from "./types";

const doc = { type: "doc" as const, content: [{ type: "paragraph" as const, content: [{ type: "text" as const, text: "An answer" }] }] };
const dates = { published: "2026-10-25", modified: "2026-11-02" };
const blog = {
  language: "en",
  mainSlug: "manaslu-permits",
  slug: "permits",
  title: "Permits",
  image: { src: "https://photos/cover", alt: "", variantWidths: [1280] },
  author: { name: "Rajan", role: "Permits manager", bio: "", profileLinks: [], isOurTeam: true },
  faqs: [{ question: "Why?", body: doc }],
  seo: { title: "Permits for 2026", description: "All three permits", shareImageBase: "https://photos/share.jpg", isLive: true, dates },
  isHidden: false,
} as unknown as BlogArticle;

describe("blogMetadata", () => {
  it("shows the typed title exactly, with its own address and dates", () => {
    const metadata = blogMetadata(blog);
    expect(metadata.title).toEqual({ absolute: "Permits for 2026" });
    expect(metadata.alternates?.canonical).toBe("/permits/");
    expect(metadata.openGraph).toMatchObject({ type: "article", publishedTime: dates.published, modifiedTime: dates.modified });
    expect(metadata.robots).toBeUndefined();
  });

  it("keeps a hidden blog out of Google but follows its links", () => {
    expect(blogMetadata({ ...blog, isHidden: true }).robots).toEqual({ index: false, follow: true });
  });

  it("names the page the Google card points to", () => {
    const metadata = blogMetadata({ ...blog, canonicalPath: "/other/" });
    expect(metadata.alternates?.canonical).toBe("/other/");
    expect(metadata.openGraph?.url).toBe("/other/");
  });

  it("lists nothing until the website is live", () => {
    expect(blogMetadata({ ...blog, seo: { ...blog.seo, isLive: false } }).robots).toEqual({ index: false, follow: false });
  });
});

describe("blogJsonLd", () => {
  type Node = Record<string, unknown> & { "@type": string };
  const graphOf = (data: ReturnType<typeof blogJsonLd>) => data["@graph"] as Node[];
  const types = (data: ReturnType<typeof blogJsonLd>) => graphOf(data).map((node) => node["@type"]);
  const node = (data: ReturnType<typeof blogJsonLd>, type: string) => graphOf(data).find((item) => item["@type"] === type);

  it("is a page about a BlogPosting with its dates, author and breadcrumb ending at the blog", () => {
    const data = blogJsonLd(blog);
    expect(types(data)).toEqual(["WebPage", "BlogPosting", "BreadcrumbList", "FAQPage"]);
    expect(node(data, "BlogPosting")).toMatchObject({ headline: "Permits", datePublished: dates.published, dateModified: dates.modified, author: { name: "Rajan", jobTitle: "Permits manager" } });
    expect(JSON.stringify(node(data, "BreadcrumbList"))).toContain('"position":3,"name":"Permits"');
    expect(node(data, "BlogPosting")).toMatchObject({ inLanguage: "en" });
  });

  it("links its nodes by their ids at the page's address", () => {
    const data = blogJsonLd(blog);
    const page = expect.stringMatching(/[^e]\/permits\/#webpage$/);
    expect(node(data, "WebPage")).toMatchObject({
      "@id": page,
      inLanguage: "en",
      isPartOf: { "@id": expect.stringMatching(/\/#website$/) },
      breadcrumb: { "@id": expect.stringMatching(/\/permits\/#breadcrumb$/) },
      mainEntity: { "@id": expect.stringMatching(/\/permits\/#article$/) },
    });
    expect(node(data, "BlogPosting")).toMatchObject({ "@id": expect.stringMatching(/\/permits\/#article$/), isPartOf: { "@id": page }, mainEntityOfPage: { "@id": page } });
    expect(node(data, "BreadcrumbList")).toMatchObject({ "@id": expect.stringMatching(/\/permits\/#breadcrumb$/) });
  });

  it("is at the German address with a German breadcrumb for a German blog", () => {
    const data = blogJsonLd({ ...blog, language: "de", slug: "genehmigungen" });
    expect(node(data, "BlogPosting")).toMatchObject({ inLanguage: "de", "@id": expect.stringMatching(/\/de\/genehmigungen\/#article$/) });
    expect(node(data, "WebPage")).toMatchObject({ inLanguage: "de", url: expect.stringMatching(/\/de\/genehmigungen\/$/) });
    const crumbs = JSON.stringify(node(data, "BreadcrumbList"));
    expect(crumbs).toMatch(/"name":"Startseite","item":"[^"]*\/de\/"/);
    expect(crumbs).toMatch(/"name":"Reiseratgeber","item":"[^"]*\/de\/blog\/"/);
  });

  it("gives the author's profile links: the main one as the address, all of them as the same person", () => {
    const links = ["https://www.linkedin.com/in/rajan", "https://www.facebook.com/rajan"];
    const withLinks = node(blogJsonLd({ ...blog, author: { ...blog.author, profileLinks: links } }), "BlogPosting");
    expect(withLinks).toMatchObject({ author: { "@type": "Person", name: "Rajan", url: links[0], sameAs: links } });
    expect(JSON.stringify(node(blogJsonLd(blog), "BlogPosting"))).not.toContain("sameAs");
  });

  it("answers each question in plain text, and leaves the questions out without any", () => {
    expect(JSON.stringify(blogJsonLd(blog))).toContain('"text":"An answer"');
    expect(types(blogJsonLd({ ...blog, faqs: [] }))).toEqual(["WebPage", "BlogPosting", "BreadcrumbList"]);
  });
});
