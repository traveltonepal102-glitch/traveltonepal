import { describe, expect, it } from "vitest";

import type { HomeData } from "@/features/home/types";

import { popularLinks } from "./popularLinks";

const guide = (slug: string, isFeatured: boolean, language: "en" | "de" = "en") =>
  ({ slug, href: language === "en" ? `/${slug}` : `/de/${slug}`, language, title: slug, text: `About ${slug}`, isFeatured }) as HomeData["allGuides"][number];

const home = {
  language: "en",
  trek: { days: 7, name: "Tamang Heritage Trail", itinerary: { days: [{}] } } as HomeData["trek"],
  trekCard: { priceFromUsd: 270 } as HomeData["trekCard"],
  allGuides: [guide("newest", false), guide("tamang-heritage-trail-homestays", true)],
} as const satisfies Pick<HomeData, "language" | "trek" | "trekCard" | "allGuides">;

describe("popularLinks", () => {
  it("links the itinerary, the prices, the featured guide and About", () => {
    expect(popularLinks(home).map((link) => link.href)).toEqual(["/#itinerary", "/#price", "/tamang-heritage-trail-homestays", "/about"]);
  });

  it("keeps only About when the website has nothing else yet", () => {
    expect(popularLinks({ language: "en", trek: null, trekCard: null, allGuides: [] })).toEqual([{ href: "/about", title: "About our team", text: "The local team behind the trek." }]);
  });
});
