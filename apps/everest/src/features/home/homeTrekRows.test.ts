import type { WebTrekGuideRow, WebTrekPageRow, WebTrekRow } from "@ttn/site-data/database.types";
import { describe, expect, it } from "vitest";

import { toHomeGuideTeam } from "./homeTrekExtras";
import { toHomeTrek, toTrekCard } from "./homeTrekRows";

const EMPTY_DOC = { type: "doc", content: [{ type: "paragraph" }] };

const doc = (text: string) => ({ type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text }] }] });

const summary = {
  slug: "manaslu-circuit-trek",
  main_slug: "manaslu-circuit-trek",
  locale: "de",
  name: "Manaslu Circuit Trek",
  summary: "",
  region_name: "Manaslu",
  days: 13,
  difficulty: "challenging",
  max_altitude_m: 5106,
  season_label: "",
  price_from: 1500,
  currency: "USD",
  has_page: true,
  cover_id: null,
  cover_variant_widths: null,
} as unknown as WebTrekRow;

const page = {
  short_name: "Manaslu Circuit",
  protected_area: "Manaslu Conservation Area",
  start_finish: "Kathmandu",
  daily_walking: "",
  accommodation: " Teahouses ",
  hidden_shared_sections: [],
  section_order: ["faq", "itinerary", "intro", "pricing", "founder"],
  introduction: doc("From rice terraces to the pass."),
  highlights: [],
  highlights_heading: "",
  suitability_points: [],
  suitability_intro: "",
  suitability_heading: "",
  itinerary_intro: doc(""),
  itinerary_heading: "",
  days: [{ title: "Arrive", altitude_m: 1400, description: doc("Welcome."), is_high_point: false }, { title: "The pass", altitude_m: 5106, description: doc("Up."), is_high_point: true }],
  group_prices: [{ label: "1 person", short_label: "1", price: 1590 }, { label: "3–5 people", short_label: "3–5", price: 1280, is_default: true }],
  pricing_intro: "",
  pricing_heading: "",
  included: [{ title: "Permits", text: "All of them" }],
  excluded: [],
  inclusions_heading: "",
  packing_groups: [],
  packing_heading: "",
  packing_intro: "",
  packing_line: EMPTY_DOC,
  route_map_line: EMPTY_DOC,
  months_line: EMPTY_DOC,
  faqs: [{ title: "Trek", icon: "info", items: [{ question: "Is it hard?", answer: doc("Yes.") }, { question: "No answer", answer: doc("") }] }],
  faq_heading: "",
  similar_slugs: [],
  similar_heading: "",
  similar_intro: "",
  region_month_ratings: ["avoid", "avoid", "best", "best", "best", "possible", "avoid", "avoid", "best", "best", "best", "possible"],
  pdf_map_path: null,
  gpx_track_path: null,
  guides_heading: "",
  guides_intro: "",
  meal_budget_min: null,
  meal_budget_max: null,
  meal_trail_tips: [],
  meal_teahouse_notes: [],
  my_maps_id: null,
  map_place: "",
  route_map_heading: "",
  know_heading: "",
  know_intro: "",
  know_topics: [],
  distance_km: null,
  transport: "",
  guide_ratio: "",
} as unknown as WebTrekPageRow;

const trek = (overrides: Partial<WebTrekPageRow> = {}, guides: readonly WebTrekGuideRow[] = []) => toHomeTrek({ summary, page: { ...page, ...overrides }, photos: [], guides }, "https://photos", "https://files", "de");

describe("the home page's main trek", () => {
  it("keeps the trek editor's order, only for sections this design has and that have content", () => {
    // The editor's order first; a section missing from it comes back where it follows by default, full-width ones last.
    const { sections } = trek();
    expect(sections.indexOf("itinerary")).toBeLessThan(sections.indexOf("intro"));
    expect(sections.slice(-2)).toEqual(["faq", "booking_cta"]);
    expect(sections).not.toContain("highlights");
    expect(sections).not.toContain("packing");
    expect(sections).not.toContain("guides");
    expect(sections).not.toContain("route_map");
    expect(sections).not.toContain("field_guide");
  });

  it("passes on the lines under the packing list's and route map's headings as rich text, links kept", () => {
    const linked = { type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text: "Permits", marks: [{ type: "link", attrs: { href: "/permits" } }] }] }] };
    const result = trek({ packing_line: linked, route_map_line: linked, map_place: "Samagaun" });
    expect(result.packing.line).toEqual(linked);
    expect(result.routeMap?.line).toEqual(linked);
    expect(trek().packing.line.content).toEqual([{ type: "paragraph" }]);
  });

  it("takes the introduction photo chosen in the trek editor; none or a broken one leaves the page its default", () => {
    const photo = { cover_id: "p1", cover_width: 1200, cover_height: 1250, cover_variant_widths: [640, 1200], cover_file_name: "phu-village", cover_placeholder: "", cover_place: "Phu", cover_alt_text: "Phu village on its hill", cover_caption: "" };
    expect(trek({ intro_photo: photo }).intro.photo).toMatchObject({ src: "https://photos/p1", alt: "Phu village on its hill", variantWidths: [640, 1200], fileName: "phu-village" });
    expect(trek({ intro_photo: null }).intro.photo).toBeUndefined();
    expect(trek({ intro_photo: { cover_id: "p1" } }).intro.photo).toBeUndefined();
  });

  it("shows the company's sections unless the trek hides them", () => {
    const shared = ["founder", "consultation", "why_book", "credentials", "booking_form", "booking_cta"] as const;
    for (const section of shared) {
      expect(trek().sections).toContain(section);
      expect(trek({ hidden_shared_sections: [section] }).sections).not.toContain(section);
    }
  });

  it("has the trek's guides in the admin's order, with the region in the local badge", () => {
    const guide = (name: string, position: number) => ({ id: name, name, role: "Lead guide", position, badge: "local", home_village: "", home_district: "", quote: "", languages: ["English"], other_certificates: [], is_licensed: true, has_wfr: false, has_first_aid: false, years_guiding: 12 }) as unknown as WebTrekGuideRow;
    const result = trek({}, [guide("Second", 2), guide("First", 1)]);
    expect(result.sections).toContain("guides");
    expect(result.guides.team.map((person) => person.name)).toEqual(["First", "Second"]);
    expect(result.guides.team[0]).toMatchObject({ badge: "aus der Region Manaslu", certBadge: "Lizenziert", experience: "12+ Jahre als Guide", home: "Manaslu" });
  });

  it("leaves the word region out of the local badge", () => {
    expect(toHomeGuideTeam([{ id: "a", name: "A", role: "Guide", position: 1, badge: "local", home_village: "", home_district: "", quote: "", languages: [], other_certificates: [] } as unknown as WebTrekGuideRow], "Manaslu Region", "https://photos", "de")[0]?.badge).toBe("aus der Region Manaslu");
  });

  it("builds the route map from a My Maps id, else the place, and leaves it out with neither", () => {
    expect(trek().routeMap).toBeNull();
    expect(trek({ map_place: "Samagaon, Nepal" }).routeMap).toMatchObject({ hasTrailLine: false });
    expect(trek({ my_maps_id: "12OcfrtJkhJ8Z3YFw" }).routeMap).toMatchObject({ hasTrailLine: true, heading: "Routenkarte Manaslu Circuit" });
  });

  it("has meals unless the trek hides them or says nothing about them", () => {
    expect(trek().meals).toBeNull();
    expect(trek({ meal_budget_min: 25, meal_budget_max: 35 }).meals?.budget).toEqual({ min: 25, max: 35, currency: "USD" });
    expect(trek({ meal_budget_min: 25, meal_budget_max: 35, hidden_shared_sections: ["meals"] }).meals).toBeNull();
  });

  it("shows a field guide topic with words", () => {
    const result = trek({ know_topics: [{ title: "Season", icon: "route", body: doc("Go in spring."), note: "", photo: null }, { title: "Empty", icon: "route", body: doc(""), note: "", photo: null }] });
    expect(result.sections).toContain("field_guide");
    expect(result.fieldGuide.topics.map((topic) => topic.title)).toEqual(["Season"]);
  });

  it("keeps the reviews' place when the trek hides its Google reviews, for its video reviews", () => {
    expect(trek()).toMatchObject({ showsGoogleReviews: true });
    expect(trek().sections).toContain("reviews");
    const hidden = trek({ hidden_shared_sections: ["reviews"] });
    expect(hidden.sections).toContain("reviews");
    expect(hidden.showsGoogleReviews).toBe(false);
  });

  it("shows only the facts filled in", () => {
    expect(trek().facts.map((fact) => [fact.label, fact.value])).toEqual([
      ["Dauer", "13 Tage"],
      ["Schwierigkeit", "Anspruchsvoll"],
      ["Höchster Punkt", "5.106 m"],
      ["Start/Ziel", "Kathmandu"],
      ["Unterkunft", "Teahouses"],
    ]);
    expect(trek({ distance_km: 160, transport: "Jeep", guide_ratio: "1 : 4" }).facts.map((fact) => fact.value)).toEqual(expect.arrayContaining(["160 km", "Jeep", "1 : 4"]));
  });

  it("puts the short figures before the typed details", () => {
    const facts = trek({ distance_km: 120, transport: "Flug" }).facts;
    expect(facts.map((fact) => [fact.label, fact.kind])).toEqual([
      ["Dauer", "figure"],
      ["Schwierigkeit", "figure"],
      ["Höchster Punkt", "figure"],
      ["Strecke", "figure"],
      ["Start/Ziel", "detail"],
      ["Unterkunft", "detail"],
      ["Transport", "detail"],
    ]);
  });

  it("numbers the days and drops a question without an answer", () => {
    const result = trek();
    expect(result.itinerary.days.map((day) => day.number)).toEqual([1, 2]);
    expect(result.itinerary.days.map((day) => day.topPlace)).toEqual(["Arrive", "The pass"]);
    expect(result.faq.items.map((item) => item.question)).toEqual(["Is it hard?"]);
  });

  it("keeps the questions under their topics for the tabs, and every question for the structured data", () => {
    const result = trek({
      faqs: [
        { title: "Basics", icon: "info", items: [{ question: "How long?", answer: doc("Ten days.") }] },
        { title: "Permits", icon: "info", items: [{ question: "Which permits?", answer: doc("Two.") }, { question: "Empty", answer: doc("") }] },
      ],
    });
    expect(result.faq.groups.map((group) => [group.title, group.items.map((item) => item.question)])).toEqual([
      ["Basics", ["How long?"]],
      ["Permits", ["Which permits?"]],
    ]);
    expect(result.faq.items.map((item) => item.question)).toEqual(["How long?", "Which permits?"]);
  });

  it("gives each day the place and altitude of its night, its own altitude when none is typed", () => {
    const result = trek({
      days: [
        { title: "Over the pass", place: "Ngawal", altitude_m: 5320, sleep_altitude_m: 3650, description: doc("Up and down."), is_high_point: true },
        { title: "Rest in Phu", place: "Phu", altitude_m: 4080, description: doc("Rest."), is_high_point: false },
      ],
    });
    expect(result.itinerary.days.map((day) => [day.place, day.nightAltitudeM])).toEqual([
      ["Ngawal", 3650],
      ["Phu", 4080],
    ]);
  });

  it("uses the short name in headings left blank, and the admin's words when typed", () => {
    expect(trek().faq.heading).toBe("Fragen zum Manaslu Circuit");
    expect(trek({ faq_heading: "Deine Fragen" }).faq.heading).toBe("Deine Fragen");
  });

  it("takes the itinerary's heading as typed, else its own words (the number of days is the section's label)", () => {
    expect(trek().itinerary.heading).toBe("Reiseverlauf Tag für Tag");
    expect(trek({ itinerary_heading: "Deine Route" }).itinerary.heading).toBe("Deine Route");
  });

  it("has best months only with all twelve ratings", () => {
    expect(trek().months?.ratings).toHaveLength(12);
    expect(trek({ region_month_ratings: ["best"] }).months).toBeNull();
  });
});

describe("the main trek on an English page", () => {
  const english = (overrides: Partial<WebTrekPageRow> = {}, guides: readonly WebTrekGuideRow[] = []) =>
    toHomeTrek({ summary, page: { ...page, ...overrides }, photos: [], guides }, "https://photos", "https://files", "en");

  it("labels the facts in English, with English numbers", () => {
    expect(english({ distance_km: 130 }).facts.map((fact) => [fact.label, fact.value])).toEqual([
      ["Duration", "13 days"],
      ["Difficulty", "Challenging"],
      ["Highest point", "5,106 m"],
      ["Distance", "130 km"],
      ["Start and finish", "Kathmandu"],
      ["Stay", "Teahouses"],
    ]);
  });

  it("fills blank headings with English words", () => {
    const trek = english({ my_maps_id: "12OcfrtJkhJ8Z3YFw" });
    expect(trek).toMatchObject({ difficulty: "Challenging", place: "Manaslu Conservation Area" });
    expect(trek.intro.heading).toBe("About the Manaslu Circuit");
    expect(trek.itinerary.heading).toBe("Day-by-day itinerary");
    expect(trek.faq.heading).toBe("Questions about the Manaslu Circuit");
    expect(trek.months?.heading).toBe("Best months for the Manaslu Circuit");
    expect(trek.routeMap?.heading).toBe("Manaslu Circuit route map");
    expect(trek.fieldGuide.heading).toBe("Manaslu Circuit Trek guide: best season, facilities and safety");
  });

  it("gives the guides English badges and experience", () => {
    const guide = { id: "a", name: "A", role: "Guide", position: 1, badge: "local", home_village: "", home_district: "", quote: "", languages: ["Japanese"], other_certificates: [], is_licensed: true, years_guiding: 9 } as unknown as WebTrekGuideRow;
    expect(english({}, [guide]).guides.team[0]).toMatchObject({ badge: "Manaslu local", experience: "9+ years guiding", languages: ["Japanese"] });
    expect(toHomeGuideTeam([guide], "Everest Region", "https://photos", "en")[0]?.badge).toBe("Everest local");
  });
});

describe("a trek's card", () => {
  it("links to its page in its own language, the main trek to that language's home page", () => {
    expect(toTrekCard(summary, "https://photos", "other-trek", "de")).toMatchObject({ href: "/manaslu-circuit-trek", mainSlug: "manaslu-circuit-trek", language: "de" });
    expect(toTrekCard(summary, "https://photos", "manaslu-circuit-trek", "de").href).toBe("/");
    const english = { ...summary, slug: "manaslu-circuit-trek-en", locale: "en" } as WebTrekRow;
    expect(toTrekCard(english, "https://photos", "other-trek", "de")).toMatchObject({ href: "/en/manaslu-circuit-trek-en", mainSlug: "manaslu-circuit-trek", language: "en" });
    expect(toTrekCard(english, "https://photos", "manaslu-circuit-trek", "de").href).toBe("/en");
    // Not translated yet: the German card on an English page links to the German page.
    expect(toTrekCard(summary, "https://photos", "other-trek", "de")).toMatchObject({ href: "/manaslu-circuit-trek", language: "de" });
  });

  it("writes its words in the page's language, whatever language its text is in", () => {
    expect(toTrekCard(summary, "https://photos", "other-trek", "de")).toMatchObject({ difficulty: "Anspruchsvoll", region: "Manaslu" });
    expect(toTrekCard({ ...summary, region_name: "Everest Region" } as WebTrekRow, "https://photos", "other-trek", "de").region).toBe("Everest-Region");
    expect(toTrekCard({ ...summary, region_name: "Everest Region" } as WebTrekRow, "https://photos", "other-trek", "en")).toMatchObject({ difficulty: "Challenging", region: "Everest Region", language: "de" });
  });
});
