import type { HomeSectionKey } from "../types";

/** Each block's anchor on the trip page (design: #overview, #itinerary, #map…): the tabs, the header and other pages link to them. */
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

/** The office team, the last card (not one of the trek editor's sections). */
export const TEAM_ID = "team";

/** The photos (design: #gallery) and the price card (design: #price, the hero's second button): the frame's, not the editor's. */
export const GALLERY_ID = "gallery";
export const PRICE_ID = "price";
