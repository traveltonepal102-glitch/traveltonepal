import type { WebTrekGuideRow, WebTrekPageRow, WebTrekRow } from "@ttn/site-data/database.types";
import { describe, expect, it } from "vitest";

import { toHomeGuideTeam } from "./homeTrekExtras";
import { toHomeTrek, toTrekCard } from "./homeTrekRows";
import { trekFacts } from "./trekFacts";

const EMPTY_DOC = { type: "doc", content: [{ type: "paragraph" }] };

const doc = (text: string) => ({ type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text }] }] });

const summary = {
  slug: "manaslu-circuit-trek",
  main_slug: "manaslu-circuit-trek",
  locale: "en",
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

const trek = (overrides: Partial<WebTrekPageRow> = {}, guides: readonly WebTrekGuideRow[] = [], language: "en" | "de" = "en") =>
  toHomeTrek({ summary, page: { ...page, ...overrides }, photos: [], guides }, "https://photos", "https://files", language);

describe("the home page's main trek", () => {
  it("keeps the trek editor's order, only for sections this design has and that have content", () => {
    // The editor's order first; a section missing from it comes back where it follows by default, full-width ones last.
    const { sections } = trek();
    expect(sections.indexOf("itinerary")).toBeLessThan(sections.indexOf("intro"));
    expect(sections.slice(-2)).toEqual(["faq", "booking_cta"]);
    expect(sections).not.toContain("highlights");
    expect(sections).not.toContain("packing");
    expect(sections).not.toContain("guides");
    expect(sections).not.toContain("field_guide");
  });

  it("shows the route map section only with a map (the altitude profile is in the itinerary)", () => {
    expect(trek().sections).not.toContain("route_map");
    expect(trek({ map_place: "Pokhara" }).sections).toContain("route_map");
  });

  it("passes on the lines under the packing list's and route map's headings as rich text, links kept", () => {
    const linked = { type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text: "Permits", marks: [{ type: "link", attrs: { href: "/permits" } }] }] }] };
    const result = trek({ packing_line: linked, route_map_line: linked, map_place: "Samagaun" });
    expect(result.packing.line).toEqual(linked);
    expect(result.routeMap?.line).toEqual(linked);
    expect(trek().packing.line.content).toEqual([{ type: "paragraph" }]);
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
    expect(result.guides.team[0]).toMatchObject({ badge: "Manaslu local", certBadge: "Licensed", experience: "12+ years guiding", home: "Manaslu" });
  });

  it("words a guide's badge and years in German on a German page", () => {
    const guide = { id: "a", name: "A", role: "Guide", position: 1, badge: "local", home_village: "", home_district: "", quote: "", languages: [], other_certificates: [], years_guiding: 9 } as unknown as WebTrekGuideRow;
    expect(toHomeGuideTeam([guide], "Annapurna-Region", "https://photos", "de")[0]).toMatchObject({ badge: "Aus der Region Annapurna", experience: "9+ Jahre als Guide" });
  });

  it("leaves the word region out of the local badge", () => {
    expect(toHomeGuideTeam([{ id: "a", name: "A", role: "Guide", position: 1, badge: "local", home_village: "", home_district: "", quote: "", languages: [], other_certificates: [] } as unknown as WebTrekGuideRow], "Manaslu Region", "https://photos", "en")[0]?.badge).toBe("Manaslu local");
  });

  it("builds the route map from a My Maps id, else the place, and leaves it out with neither", () => {
    expect(trek().routeMap).toBeNull();
    expect(trek({ map_place: "Samagaon, Nepal" }).routeMap).toMatchObject({ hasTrailLine: false });
    expect(trek({ my_maps_id: "12OcfrtJkhJ8Z3YFw" }).routeMap).toMatchObject({ hasTrailLine: true, heading: "Manaslu Circuit route map" });
  });

  it("has meals unless the trek hides them or says nothing about them", () => {
    expect(trek().meals).toBeNull();
    expect(trek({ meal_budget_min: 25, meal_budget_max: 35 }).meals?.budget).toEqual({ min: 25, max: 35 });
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
    expect(hidden.showsGoogleReviews).toBe(false);
    expect(hidden.sections).toContain("reviews");
  });

  it("shows only the facts filled in, in the design's order", () => {
    expect(trek().facts.map((fact) => [fact.label, fact.value])).toEqual([
      ["Duration", "13 days"],
      ["Difficulty", "Challenging"],
      ["Max altitude", "5,106 m"],
      ["Start and finish", "Kathmandu"],
      ["Accommodation", "Teahouses"],
      ["Protected area", "Manaslu Conservation Area"],
    ]);
    expect(trek({ grade: 4 }).facts[1]?.value).toBe("Challenging · grade 4 of 5");
    expect(trek({ distance_km: 160, transport: "Jeep", guide_ratio: "1 : 4" }).facts.map((fact) => fact.value)).toEqual(expect.arrayContaining(["160 km", "Jeep", "1 : 4"]));
  });

  it("names the overview and the months with the design's words when the editor leaves them blank", () => {
    expect(trek().intro.heading).toBe("Trip overview");
    expect(trek({ intro_heading: "Introduction" }).intro.heading).toBe("Introduction");
    expect(trek().months?.heading).toBe("Dates and availability");
  });

  it("writes the facts and the design's headings in German on a German page", () => {
    const german = (overrides: Partial<WebTrekPageRow> = {}) => trek(overrides, [], "de");
    expect(german({ grade: 4, distance_km: 52.5 }).facts.map((fact) => [fact.label, fact.value])).toEqual([
      ["Dauer", "13 Tage"],
      ["Schwierigkeit", "Anspruchsvoll · Grad 4 von 5"],
      ["Maximale Höhe", "5.106 m"],
      ["Start und Ziel", "Kathmandu"],
      ["Unterkunft", "Teahouses"],
      ["Strecke", "52,5 km"],
      ["Schutzgebiet", "Manaslu Conservation Area"],
    ]);
    const result = german({ map_place: "Pokhara" });
    expect(result.intro.heading).toBe("Reiseüberblick");
    expect(result.months?.heading).toBe("Termine und Verfügbarkeit");
    expect(result.itinerary.heading).toBe("2-Tage-Reiseverlauf Tag für Tag");
    expect(result.faq.heading).toBe("Fragen zum Manaslu Circuit");
    expect(result.routeMap?.heading).toBe("Routenkarte Manaslu Circuit");
    expect(result.fieldGuide.heading).toBe("Manaslu Circuit Trek: beste Reisezeit, Versorgung und Sicherheit");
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
    expect(trek({ days: [{ title: "Pass day", place: "Ngawal", high_place: " Thorong La ", altitude_m: 5416, sleep_altitude_m: 3650, description: doc("Up.") }] }).itinerary.days[0]?.highPlace).toBe("Thorong La");
  });

  it("marks the day that climbs highest as the trek's high point, whatever the editor ticked", () => {
    const result = trek({
      days: [
        { title: "Up", place: "Camp", altitude_m: 4130, description: doc("Up."), is_high_point: false },
        { title: "Down", place: "Bamboo", altitude_m: 2310, description: doc("Down."), is_high_point: true },
      ],
    });
    expect(result.itinerary.days.map((day) => day.isHighPoint)).toEqual([true, false]);
  });

  it("keeps the grade only from 1 to 5", () => {
    expect(trek({ grade: 3 }).grade).toBe(3);
    expect(trek({ grade: 0 }).grade).toBeNull();
    expect(trek({ grade: 7 }).grade).toBeNull();
  });

  it("uses the short name in headings left blank, and the admin's words when typed", () => {
    expect(trek().faq.heading).toBe("Questions about the Manaslu Circuit");
    expect(trek({ faq_heading: "Your questions" }).faq.heading).toBe("Your questions");
  });

  it("puts the number of days before the itinerary's heading, as the trek editor expects", () => {
    expect(trek().itinerary.heading).toBe("2-day day-by-day itinerary");
    expect(trek({ itinerary_heading: "day-by-day route" }).itinerary.heading).toBe("2-day day-by-day route");
  });

  it("keeps each packing group's icon, drawn with the website's own", () => {
    const groups = trek({ packing_groups: [{ title: "Water", icon: "water_drop", items: [{ title: "Bottle", text: "1 L" }] }] }).packing.groups;
    expect(groups.map((group) => [group.title, group.icon])).toEqual([["Water", "drop"]]);
  });

  it("has best months only with all twelve ratings", () => {
    expect(trek().months?.ratings).toHaveLength(12);
    expect(trek({ region_month_ratings: ["best"] }).months).toBeNull();
  });
});

describe("a trek's card", () => {
  it("keeps the card's badge, trimmed, and links the main trek to the home page", () => {
    const card = toTrekCard({ ...summary, card_badge: " Most popular " } as WebTrekRow, "https://photos", "manaslu-circuit-trek", "en");
    expect(card.badge).toBe("Most popular");
    expect(card.href).toBe("/");
  });

  it("links a German trek to its German address, and the main trek to the German home page", () => {
    const german = { ...summary, slug: "manaslu-runde", locale: "de", card_badge: "" } as unknown as WebTrekRow;
    expect(toTrekCard(german, "https://photos", "other-trek", "de")).toMatchObject({ href: "/de/manaslu-runde", mainSlug: "manaslu-circuit-trek", language: "de", currency: "USD" });
    expect(toTrekCard(german, "https://photos", "manaslu-circuit-trek", "de").href).toBe("/de");
  });

  it("sums up a trek in the page's language", () => {
    const row = { ...summary, card_badge: "" } as WebTrekRow;
    expect(trekFacts(toTrekCard(row, "https://photos", null, "en"), "en")).toBe("13 days · Challenging · from $1,500");
    expect(trekFacts(toTrekCard(row, "https://photos", null, "de"), "de")).toBe("13 Tage · Anspruchsvoll · ab 1.500 $");
  });
});
