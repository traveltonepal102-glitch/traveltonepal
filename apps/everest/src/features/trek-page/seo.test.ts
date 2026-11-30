import { describe, expect, it } from "vitest";

import { trekPageJsonLd, trekPageMetadata } from "./seo";
import type { TrekPageData } from "./types";

const data = {
  language: "de",
  trek: { slug: "nar-phu", name: "Nar Phu", photos: [], pricing: { prices: [{ price: 570, currency: "EUR" }] }, faq: { items: [] } },
  seo: { title: "Nar Phu Trek", description: "Two villages", isLive: true, dates: { published: "2026-10-23", modified: "2026-11-03" } },
  isHidden: false,
} as unknown as TrekPageData;

describe("trekPageMetadata", () => {
  it("uses the trek's own address and exact title", () => {
    const metadata = trekPageMetadata(data);
    expect(metadata.alternates?.canonical).toBe("/nar-phu");
    expect(metadata.title).toEqual({ absolute: "Nar Phu Trek" });
  });

  it("follows the Google card's hide switch and canonical address", () => {
    expect(trekPageMetadata({ ...data, isHidden: true }).robots).toEqual({ index: false, follow: true });
    expect(trekPageMetadata({ ...data, canonicalPath: "/other" }).alternates?.canonical).toBe("/other");
  });
});

describe("trekPageJsonLd", () => {
  it("is this page's trek with its breadcrumb", () => {
    const text = JSON.stringify(trekPageJsonLd(data));
    expect(text).toContain("/nar-phu");
    expect(text).toContain("TouristTrip");
    expect(text).toContain('"BreadcrumbList"');
    expect(text).toContain('"name":"Startseite"');
    expect(text).toContain('"inLanguage":"de"');
  });

  it("is at the English page's address", () => {
    const english = { ...data, language: "en", trek: { ...data.trek, slug: "nar-phu-en" } } as TrekPageData;
    const text = JSON.stringify(trekPageJsonLd(english));
    expect(text).toMatch(/"url":"[^"]*\/en\/nar-phu-en"/);
    expect(text).toMatch(/"item":"[^"]*\/en"/);
    expect(text).toContain('"inLanguage":"en"');
    expect(text).toContain('"name":"Home"');
    expect(trekPageMetadata(english).alternates?.canonical).toBe("/en/nar-phu-en");
  });
});
