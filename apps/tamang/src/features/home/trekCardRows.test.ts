import type { WebTrekRow } from "@ttn/site-data/database.types";
import { describe, expect, it } from "vitest";

import { toTrekCard } from "./trekCardRows";

const row = (overrides: Partial<WebTrekRow> = {}) =>
  ({
    slug: "tamang-heritage-trail",
    main_slug: "tamang-heritage-trail",
    currency: "USD",
    locale: "en",
    name: "Tamang Heritage Trail",
    summary: " Villages and homestays. ",
    region_name: "Langtang",
    days: 7,
    difficulty: "easy",
    max_altitude_m: 3165,
    season_label: " Spring and autumn ",
    price_from: 470,
    cover_id: null,
    cover_variant_widths: null,
    has_page: true,
    ...overrides,
  }) as WebTrekRow;

describe("toTrekCard", () => {
  it("links the website's main trek to Home and another trek to its own page", () => {
    expect(toTrekCard(row(), "https://photos", "tamang-heritage-trail", "en")).toMatchObject({ href: "/", summary: "Villages and homestays.", season: "Spring and autumn", priceFromUsd: 470 });
    expect(toTrekCard(row({ slug: "langtang-valley-trek", main_slug: "langtang-valley-trek" }), "https://photos", "tamang-heritage-trail", "en").href).toBe("/langtang-valley-trek");
  });

  it("has no image without a cover photo", () => {
    expect(toTrekCard(row(), "https://photos", null, "en").image).toBeUndefined();
  });
});
