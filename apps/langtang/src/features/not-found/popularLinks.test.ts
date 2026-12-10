import { describe, expect, it } from "vitest";

import type { HomeData } from "@/features/home/types";

import { popularLinks } from "./popularLinks";

const guide = (slug: string, isFeatured: boolean, language: "en" | "de" = "en") =>
  ({ slug, href: language === "en" ? `/${slug}/` : `/de/${slug}/`, language, title: slug, text: `About ${slug}`, isFeatured }) as HomeData["allGuides"][number];

const home = {
  language: "en",
  trek: { days: 8, name: "Langtang Valley Trek", itinerary: { days: [{}] } } as HomeData["trek"],
  trekCard: { priceFromUsd: 270 } as HomeData["trekCard"],
  allGuides: [guide("newest", false), guide("langtang-trek-difficulty", true)],
} as const satisfies Pick<HomeData, "language" | "trek" | "trekCard" | "allGuides">;

describe("popularLinks", () => {
  it("links the itinerary, the prices, the featured guide and About", () => {
    expect(popularLinks(home).map((link) => link.href)).toEqual(["/#itinerary", "/#price", "/langtang-trek-difficulty/", "/about/"]);
  });

  it("keeps only About when the website has nothing else yet", () => {
    expect(popularLinks({ language: "en", trek: null, trekCard: null, allGuides: [] })).toEqual([{ href: "/about/", title: "About our team", text: "Local guides from the Langtang region." }]);
  });

  it("writes the links in German at the German addresses, a guide in English marked as such", () => {
    const links = popularLinks({ ...home, language: "de", allGuides: [guide("langtang-trek-difficulty", true)] });
    expect(links.map((link) => link.href)).toEqual(["/de/#itinerary", "/de/#price", "/langtang-trek-difficulty/", "/de/ueber-uns/"]);
    expect(links[0]).toMatchObject({ title: "Reiseverlauf in 8 Tagen", text: "Tag für Tag auf dem Langtang Valley Trek." });
    expect(links[1]?.text).toBe("Ab 270 $ pro Person, je nach Gruppengröße.");
    expect(links[2]?.language).toBe("en");
  });
});
