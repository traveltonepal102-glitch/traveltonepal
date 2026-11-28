import type { HomeSectionKey } from "../types";

/** Each block's anchor on the trip page (design: #itinerary, #map, #info…): the tabs, the header and other pages link to them. */
export const SECTION_IDS: Record<HomeSectionKey, string> = {
  intro: "intro",
  founder: "story",
  consultation: "ask",
  suitability: "fit",
  itinerary: "itinerary",
  inclusions: "inclusions",
  reviews: "reviews",
  guides: "guides",
  route_map: "map",
  pricing: "months",
  field_guide: "info",
  faq: "faq",
  similar: "other-treks",
  booking_cta: "book",
};

/** "The people behind Trek Langtang", the last card (not one of the trek editor's sections). */
export const TEAM_ID = "team";
