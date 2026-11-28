import type { WebTrekPageRow, WebTrekRow } from "@ttn/site-data/database.types";
import { describe, expect, it } from "vitest";

import { topicLabelOf } from "./topicLabel";
import { toHomeTrekTop } from "./trekTop";
import type { HomeDay } from "./types";

const summary = { days: 8, difficulty: "moderate", max_altitude_m: 4773 } as WebTrekRow;
const page = {
  current_season: " 2026/2027 ",
  days_note: "Kathmandu return",
  grade: 3,
  high_point: "Kyanjin Ri",
  optional_high_point: "Tserko Ri",
  optional_high_point_m: 4984,
  start_finish: "Kathmandu / Thulosyabru",
  photo_badges: [{ label: "Local guide-led", icon: "nordic_walking", tone: "green" }, { label: "" }],
} as unknown as WebTrekPageRow;
const day = (place: string, nightAltitudeM: number) => ({ place, nightAltitudeM }) as HomeDay;
const days = [day("Thulosyabru", 2210), day("Kyanjin Gompa", 3870), day("Kathmandu", 1400)];

describe("toHomeTrekTop", () => {
  it("writes the facts under the title from the trek editor", () => {
    expect(toHomeTrekTop(summary, page, days)).toEqual({
      season: "2026/2027",
      grade: "Moderate (grade 3 of 5)",
      daysText: "8 days (Kathmandu return)",
      maxAltitude: "4,984 m (Tserko Ri)",
      route: "Kathmandu → Thulosyabru → Kyanjin Gompa",
      badges: [{ label: "Local guide-led", icon: "route", tone: "green" }],
    });
  });

  it("takes the main high point when the optional one is lower or missing", () => {
    expect(toHomeTrekTop(summary, { ...page, optional_high_point_m: null }, days).maxAltitude).toBe("4,773 m (Kyanjin Ri)");
  });

  it("leaves out what the trek editor left blank", () => {
    const blank = { ...page, current_season: "", days_note: "", grade: 0, start_finish: "", photo_badges: null, high_point: "", optional_high_point_m: null };
    expect(toHomeTrekTop({ ...summary, max_altitude_m: null }, blank, days)).toEqual({ season: "", grade: "Moderate", daysText: "8 days", maxAltitude: "", route: "", badges: [] });
  });

  it("doesn't repeat the highest night when it is the start or finish", () => {
    expect(toHomeTrekTop(summary, page, [day("Thulosyabru", 2210)]).route).toBe("Kathmandu → Thulosyabru");
  });
});

describe("topicLabelOf", () => {
  it("names a topic by its icon, with a fallback", () => {
    expect(topicLabelOf("soup_kitchen")).toBe("Food");
    expect(topicLabelOf("unknown")).toBe("Good to know");
    expect(topicLabelOf(undefined)).toBe("Good to know");
  });
});
