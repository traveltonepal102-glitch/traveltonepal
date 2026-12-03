import { describe, expect, it } from "vitest";

import { blogJsonLd, blogMetadata } from "./seo";
import type { BlogArticle } from "./types";

const doc = { type: "doc" as const, content: [{ type: "paragraph" as const, content: [{ type: "text" as const, text: "An answer" }] }] };
const dates = { published: "2026-10-25", modified: "2026-11-02" };
const blog = {
  language: "de",
  mainSlug: "permits",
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
    expect(metadata.alternates?.canonical).toBe("/permits");
    expect(metadata.openGraph).toMatchObject({ type: "article", publishedTime: dates.published, modifiedTime: dates.modified });
    expect(metadata.robots).toBeUndefined();
  });

  it("keeps a hidden blog out of Google but follows its links", () => {
    expect(blogMetadata({ ...blog, isHidden: true }).robots).toEqual({ index: false, follow: true });
  });

  it("names the page the Google card points to", () => {
    const metadata = blogMetadata({ ...blog, canonicalPath: "/other" });
    expect(metadata.alternates?.canonical).toBe("/other");
    expect(metadata.openGraph?.url).toBe("/other");
  });

  it("lists nothing until the website is live", () => {
    expect(blogMetadata({ ...blog, seo: { ...blog.seo, isLive: false } }).robots).toEqual({ index: false, follow: false });
  });
});

describe("blogJsonLd", () => {
  const types = (data: ReturnType<typeof blogJsonLd>) => data["@graph"].map((node) => node["@type"]);

  it("is a BlogPosting with its dates, author and breadcrumb ending at the blog", () => {
    const data = blogJsonLd(blog);
    expect(types(data)).toEqual(["BlogPosting", "BreadcrumbList", "FAQPage"]);
    expect(data["@graph"][0]).toMatchObject({ headline: "Permits", datePublished: dates.published, dateModified: dates.modified, author: { name: "Rajan", jobTitle: "Permits manager" } });
    expect(JSON.stringify(data["@graph"][1])).toContain('"position":3,"name":"Permits"');
  });

  it("is at the German address without a prefix, in German", () => {
    const data = blogJsonLd(blog);
    expect(data["@graph"][0]).toMatchObject({ inLanguage: "de", mainEntityOfPage: expect.stringMatching(/[^n]\/permits$/) });
    expect(JSON.stringify(data["@graph"][1])).toMatch(/"item":"[^"]*[^n]\/blog"/);
    expect(data["@graph"][1]).toMatchObject({ itemListElement: [{ name: "Startseite" }, { name: "Blog" }, { name: "Permits" }] });
  });

  it("is at the English address for an English blog", () => {
    const data = blogJsonLd({ ...blog, language: "en", slug: "permits-en" });
    expect(data["@graph"][0]).toMatchObject({ inLanguage: "en", mainEntityOfPage: expect.stringMatching(/\/en\/permits-en$/) });
    expect(JSON.stringify(data["@graph"][1])).toMatch(/"item":"[^"]*\/en\/blogs"/);
    expect(data["@graph"][1]).toMatchObject({ itemListElement: [{ name: "Home" }, { name: "Blogs" }, { name: "Permits" }] });
    expect(blogMetadata({ ...blog, language: "en", slug: "permits-en" }).alternates?.canonical).toBe("/en/permits-en");
  });

  it("gives the author's profile links: the main one as the address, all of them as the same person", () => {
    const links = ["https://www.linkedin.com/in/rajan", "https://www.facebook.com/rajan"];
    const withLinks = blogJsonLd({ ...blog, author: { ...blog.author, profileLinks: links } })["@graph"][0];
    expect(withLinks).toMatchObject({ author: { "@type": "Person", name: "Rajan", url: links[0], sameAs: links } });
    expect(JSON.stringify(blogJsonLd(blog)["@graph"][0])).not.toContain("sameAs");
  });

  it("answers each question in plain text, and leaves the questions out without any", () => {
    expect(JSON.stringify(blogJsonLd(blog))).toContain('"text":"An answer"');
    expect(types(blogJsonLd({ ...blog, faqs: [] }))).toEqual(["BlogPosting", "BreadcrumbList"]);
  });
});
