import type { WebTrekPageRow, WebTrekRow } from "@ttn/site-data/database.types";
import { describe, expect, it } from "vitest";

import { toBadges, toTopFacts } from "./topFacts";

const summary = { days: 22, difficulty: "strenuous", max_altitude_m: 5143, season_label: "Mar–May, Oct–Nov" } as unknown as WebTrekRow;

const page = (overrides: Partial<WebTrekPageRow> = {}) =>
  ({ days_note: "Kathmandu return", grade: 5, high_point: "Pangpema (North Base Camp)", current_season: "", start_finish: "Kathmandu", photo_badges: [], ...overrides }) as unknown as WebTrekPageRow;

describe("toTopFacts", () => {
  it("gives the hero's five facts with their notes and the grade", () => {
    const facts = toTopFacts(summary, page(), "en");
    expect(facts.map((fact) => fact.label)).toEqual(["Duration", "Difficulty", "Highest point", "Best season", "Start and finish"]);
    expect(facts[1]).toMatchObject({ note: "Grade 5 of 5", grade: 5 });
    expect(facts[2]).toMatchObject({ value: "5,143 m", note: "Pangpema (North Base Camp)" });
    expect(facts[0]?.note).toBe("Kathmandu return");
  });

  it("leaves out a fact left blank and a grade outside 1–5", () => {
    const facts = toTopFacts({ ...summary, season_label: " " }, page({ start_finish: "", grade: 0 }), "en");
    expect(facts.map((fact) => fact.label)).toEqual(["Duration", "Difficulty", "Highest point"]);
    expect(facts[1]).toMatchObject({ note: "", grade: undefined });
  });

  it("labels them in German", () => {
    expect(toTopFacts(summary, page(), "de")[1]?.note).toBe("Grad 5 von 5");
  });
});

describe("toBadges", () => {
  it("reads the photo badges with this website's icons, dropping broken ones", () => {
    const badges = toBadges(page({ photo_badges: [{ label: "Restricted area", icon: "landscape", tone: "brand" }, { icon: "star" }] }));
    expect(badges).toEqual([{ label: "Restricted area", icon: "mountain" }]);
  });
});
