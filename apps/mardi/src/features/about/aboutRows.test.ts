import type { WebAboutTeamRow, WebSitePageRow } from "@ttn/site-data/database.types";
import { describe, expect, it } from "vitest";

import { toAboutContent, toTeam } from "./aboutRows";

const row = (content: unknown, overrides: Partial<WebSitePageRow> = {}) =>
  ({ heading: "About us", intro: "Who we are", eyebrow: "", seo_title: "", seo_description: "", published_at: "2026-10-01T00:00:00Z", updated_at: "2026-10-05T00:00:00Z", share_id: null, cover_id: null, cover_variant_widths: null, story_photos: [], founder_name: null, founder_role: null, content, ...overrides }) as unknown as WebSitePageRow;

describe("the About page", () => {
  it("still shows what it has when the content is half filled or broken", () => {
    expect(toAboutContent(row({ listen: { cardTitle: "We listen first", cardText: "We ask first." } }), "https://photos", "en").beliefs).toEqual([{ id: "listen", title: "We listen first", text: "We ask first." }]);
    expect(toAboutContent(row("broken"), "https://photos", "en").beliefs).toEqual([]);
    expect(toAboutContent(row({ safety: { facts: [{ title: "Rescue plan", text: "From our office." }, {}] } }), "https://photos", "en").safetyFacts).toEqual([{ title: "Rescue plan", text: "From our office." }]);
  });

  it("falls back to the page's own words for Google", () => {
    expect(toAboutContent(row({}), "https://photos", "en").top.seo).toMatchObject({ title: "About us", description: "Who we are" });
  });

  it("has the founder only with a name, and a stat only with its label", () => {
    expect(toAboutContent(row({}), "https://photos", "en").founder).toBeUndefined();
    expect(toAboutContent(row({}, { founder_name: " Sandip ", founder_role: "Founder" }), "https://photos", "en").founder).toEqual({ name: "Sandip", role: "Founder" });
    expect(toAboutContent(row({ statValue: "All" }), "https://photos", "en").stat).toBeUndefined();
  });

  it("reads this website's own typed number of trekking regions, empty when none is typed", () => {
    expect(toAboutContent(row({ trekkingRegions: "3" }), "https://photos", "en").trekkingRegions).toBe("3");
    expect(toAboutContent(row({}), "https://photos", "en").trekkingRegions).toBe("");
  });

  it("writes the photos' image texts in the page's language", () => {
    const cover = { cover_id: "cover", cover_variant_widths: [480] };
    expect(toAboutContent(row({}, cover), "https://photos", "en").top.cover?.alt).toContain("Mardi Trekking's team");
    expect(toAboutContent(row({}, cover), "https://photos", "de").top.cover?.alt).toContain("Das Team von Mardi Trekking");
  });
});

describe("the team", () => {
  const person = (id: string, team_group: "office" | "guides", years = 0) => ({ id, name: id, role: "Role", place: "", languages: [], team_group, sort_group: team_group === "office" ? 0 : 1, years_guiding: years, cover_id: null, cover_variant_widths: null }) as unknown as WebAboutTeamRow;

  it("keeps the office and only the guides on this website's treks, the most experienced first", () => {
    const rows = [person("everest-guide", "guides", 30), person("manaslu-guide", "guides", 5), person("senior-guide", "guides", 20), person("office", "office")];
    expect(toTeam(rows, new Set(["manaslu-guide", "senior-guide"]), "https://photos").map((member) => member.id)).toEqual(["office", "senior-guide", "manaslu-guide"]);
  });

  it("keeps each guide's years on the trail for their card", () => {
    expect(toTeam([person("guide", "guides", 9)], new Set(["guide"]), "https://photos")[0]?.years).toBe(9);
  });
});
