import type { WebAboutTeamRow, WebSitePageRow } from "@ttn/site-data/database.types";
import { describe, expect, it } from "vitest";

import { toAboutContent, toTeam } from "./aboutRows";

const row = (content: unknown, overrides: Partial<WebSitePageRow> = {}) =>
  ({ heading: "About us", intro: "Who we are", eyebrow: "", seo_title: "", seo_description: "", published_at: "2026-10-01T00:00:00Z", updated_at: "2026-10-05T00:00:00Z", share_id: null, cover_id: null, cover_variant_widths: null, story_photos: [], founder_name: null, founder_role: null, content, ...overrides }) as unknown as WebSitePageRow;

describe("the About page", () => {
  it("still shows what it has when the content is half filled or broken", () => {
    expect(toAboutContent(row({ listen: { heading: "We listen first" } }), "https://photos", "de").listen.heading).toBe("We listen first");
    expect(toAboutContent(row("broken"), "https://photos", "de").honest.heading).toBe("");
  });

  it("falls back to the page's own words for Google", () => {
    expect(toAboutContent(row({}), "https://photos", "de").top.seo).toMatchObject({ title: "About us", description: "Who we are" });
  });

  it("has the founder only with a name, and a stat only with its label", () => {
    expect(toAboutContent(row({}), "https://photos", "de").founder).toBeUndefined();
    expect(toAboutContent(row({}, { founder_name: " Sandip ", founder_role: "Founder" }), "https://photos", "de").founder).toEqual({ name: "Sandip", role: "Founder" });
    expect(toAboutContent(row({ statValue: "All" }), "https://photos", "de").stat).toBeUndefined();
  });

  it("reads this website's own typed number of trekking regions, empty when none is typed", () => {
    expect(toAboutContent(row({ trekkingRegions: "3" }), "https://photos", "de").trekkingRegions).toBe("3");
    expect(toAboutContent(row({}), "https://photos", "de").trekkingRegions).toBe("");
  });

  it("splits typed text into paragraphs at the empty lines", () => {
    expect(toAboutContent(row({ voiceHeading: "Our voice", voiceText: "One.\n\nTwo." }), "https://photos", "de").story.voice.paragraphs).toEqual(["One.", "Two."]);
  });

  it("writes the photos' image texts in the page's language", () => {
    const withPhotos = (language: "de" | "en") => toAboutContent(row({}, { cover_id: "cover", cover_variant_widths: [640], founder_name: "Dipesh", story_photos: [{ position: 1, id: "founder", variant_widths: [640], file_name: null, alt_text: null }] as unknown as WebSitePageRow["story_photos"] }), "https://photos", language);
    expect(withPhotos("de").top.cover?.alt).toBe("Das Team von Annapurna Trekking");
    expect(withPhotos("en").top.cover?.alt).toBe("Annapurna Trekking's team");
    expect(withPhotos("de").story.photo?.alt).toBe("Dipesh, Gründer von Annapurna Trekking");
    expect(withPhotos("en").story.photo?.alt).toBe("Dipesh, founder of Annapurna Trekking");
  });
});

describe("the team", () => {
  const person = (id: string, team_group: "office" | "guides", years = 0) => ({ id, name: id, role: "Role", place: "", languages: [], team_group, sort_group: team_group === "office" ? 0 : 1, years_guiding: years, cover_id: null, cover_variant_widths: null }) as unknown as WebAboutTeamRow;

  it("keeps the office and only the guides on this website's treks, the most experienced first", () => {
    const rows = [person("everest-guide", "guides", 30), person("manaslu-guide", "guides", 5), person("senior-guide", "guides", 20), person("office", "office")];
    expect(toTeam(rows, new Set(["manaslu-guide", "senior-guide"]), "https://photos").map((member) => member.id)).toEqual(["office", "senior-guide", "manaslu-guide"]);
  });
});
