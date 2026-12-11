import { describe, expect, it } from "vitest";

import { trekPageJsonLd, trekPageMetadata } from "./seo";
import type { TrekPageData } from "./types";

const data = {
  language: "en",
  trek: {
    slug: "tamang-heritage-trek",
    name: "Tamang Heritage Trek",
    days: 7,
    photos: [],
    itinerary: { days: [{ number: 1, title: "Kathmandu to Syabrubesi" }, { number: 2, title: "" }] },
    pricing: { prices: [{ priceUsd: 570 }] },
    faq: { items: [] },
  },
  seo: { title: "Tamang Heritage Trek", description: "Two villages", isLive: true, dates: { published: "2026-10-23", modified: "2026-11-03" } },
  isHidden: false,
} as unknown as TrekPageData;

describe("trekPageMetadata", () => {
  it("uses the trek's own address and exact title", () => {
    const metadata = trekPageMetadata(data);
    expect(metadata.alternates?.canonical).toBe("/tamang-heritage-trek/");
    expect(metadata.title).toEqual({ absolute: "Tamang Heritage Trek" });
  });

  it("follows the Google card's hide switch and canonical address", () => {
    expect(trekPageMetadata({ ...data, isHidden: true }).robots).toEqual({ index: false, follow: true });
    expect(trekPageMetadata({ ...data, canonicalPath: "/other/" }).alternates?.canonical).toBe("/other/");
  });
});

describe("trekPageJsonLd", () => {
  it("is this page's trek with its breadcrumb", () => {
    const text = JSON.stringify(trekPageJsonLd(data));
    expect(text).toContain("/tamang-heritage-trek/");
    expect(text).toContain("TouristTrip");
    expect(text).toContain('"BreadcrumbList"');
  });

  it("writes the German page's address and breadcrumb in German", () => {
    const text = JSON.stringify(trekPageJsonLd({ ...data, language: "de" }));
    expect(text).toContain("/de/tamang-heritage-trek/");
    expect(text).toContain('"name":"Startseite"');
    expect(text).toContain('"name":"Langtang-Treks"');
  });

  it("links the page, its trek and its breadcrumb by their ids, in the page's language", () => {
    const graph = trekPageJsonLd({ ...data, language: "de" })["@graph"] as Record<string, unknown>[];
    const [page, trip] = graph;
    const at = (hash: string) => ({ "@id": expect.stringMatching(new RegExp(`[^e]/de/tamang-heritage-trek/#${hash}$`)) });
    expect(page).toMatchObject({
      "@type": "WebPage",
      ...at("webpage"),
      inLanguage: "de",
      isPartOf: { "@id": expect.stringMatching(/[^/]\/#website$/) },
      breadcrumb: at("breadcrumb"),
      mainEntity: at("trip"),
    });
    expect(trip).toMatchObject({ "@type": "TouristTrip", ...at("trip"), mainEntityOfPage: at("webpage") });
    expect(graph.at(-1)).toMatchObject({ "@type": "BreadcrumbList", ...at("breadcrumb") });
  });

  it("gives the trek's length and one stop per day, named in the page's language", () => {
    const [, trip] = trekPageJsonLd({ ...data, language: "de" })["@graph"];
    expect(trip).toMatchObject({
      duration: "P7D",
      itinerary: {
        "@type": "ItemList",
        numberOfItems: 2,
        itemListElement: [
          { "@type": "ListItem", position: 1, item: { "@type": "Place", name: "Tag 1: Kathmandu to Syabrubesi" } },
          { "@type": "ListItem", position: 2, item: { "@type": "Place", name: "Tag 2" } },
        ],
      },
    });
  });

  it("leaves out the length and the days a trek doesn't have", () => {
    const [, trip] = trekPageJsonLd({ ...data, trek: { ...data.trek, days: 0, itinerary: { ...data.trek.itinerary, days: [] } } })["@graph"];
    expect(trip).not.toHaveProperty("duration");
    expect(trip).not.toHaveProperty("itinerary");
  });
});
