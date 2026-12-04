import { describe, expect, it } from "vitest";

import { homeJsonLd } from "./homeJsonLd";
import type { HomeSeo, HomeTrek } from "./types";

const seo = { title: "Tamang Heritage Trail", description: "Private trek", isLive: true, dates: { published: "2026-10-26", modified: "2026-11-05" } } as HomeSeo;
const trek = {
  name: "Tamang Heritage Trail",
  photos: [],
  itinerary: { days: [{ number: 1, title: "Drive Kathmandu to Syabrubesi (1,503 m)" }, { number: 2, title: "Syabrubesi to Gatlang (2,238 m)" }] },
  pricing: { prices: [{ priceUsd: 1590 }, { priceUsd: 1110 }] },
  faq: { items: [{ question: "Is it hard?", answer: "Yes." }] },
} as unknown as HomeTrek;

describe("the home page's structured data", () => {
  it("sends the page's dates, the trek's price range and its questions", () => {
    const graph = JSON.stringify(homeJsonLd(trek, seo));
    expect(graph).toContain('"datePublished":"2026-10-26"');
    expect(graph).toContain('"dateModified":"2026-11-05"');
    expect(graph).toContain('"lowPrice":1110');
    expect(graph).toContain('"highPrice":1590');
    expect(graph).toContain('"FAQPage"');
  });

  it("lists the trek's days as its itinerary", () => {
    const trip = homeJsonLd(trek, seo)["@graph"].find((node) => node["@type"] === "TouristTrip");
    expect(trip).toMatchObject({
      itinerary: {
        "@type": "ItemList",
        numberOfItems: 2,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Day 1: Drive Kathmandu to Syabrubesi (1,503 m)" },
          { "@type": "ListItem", position: 2, name: "Day 2: Syabrubesi to Gatlang (2,238 m)" },
        ],
      },
    });
  });

  it("never sends a rating, and leaves out prices and questions the trek doesn't have", () => {
    const graph = JSON.stringify(homeJsonLd({ ...trek, pricing: { heading: "", intro: "", prices: [] }, faq: { heading: "", items: [], groups: [] }, itinerary: { ...trek.itinerary, days: [] } }, seo));
    expect(graph).not.toContain("aggregateRating");
    expect(graph).not.toContain("itinerary");
    expect(graph).not.toContain("AggregateOffer");
    expect(graph).not.toContain("FAQPage");
  });
});
