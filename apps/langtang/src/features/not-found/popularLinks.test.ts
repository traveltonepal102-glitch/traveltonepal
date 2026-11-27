import { describe, expect, it } from "vitest";

import type { HomeData } from "@/features/home/types";

import { popularLinks } from "./popularLinks";

const guide = (slug: string, isFeatured: boolean) => ({ slug, title: slug, text: `About ${slug}`, isFeatured }) as HomeData["allGuides"][number];

describe("popularLinks", () => {
  it("links the itinerary, the prices, the featured guide and About", () => {
    const home = {
      trek: { days: 8, name: "Langtang Valley Trek", itinerary: { days: [{}] } } as HomeData["trek"],
      trekCard: { priceFromUsd: 270 } as HomeData["trekCard"],
      allGuides: [guide("newest", false), guide("langtang-trek-difficulty", true)],
    };
    expect(popularLinks(home).map((link) => link.href)).toEqual(["/#itinerary", "/#pricing", "/langtang-trek-difficulty", "/about"]);
  });

  it("keeps only About when the website has nothing else yet", () => {
    expect(popularLinks({ trek: null, trekCard: null, allGuides: [] })).toEqual([{ href: "/about", title: "About our team", text: "Local guides from the Langtang region." }]);
  });
});
