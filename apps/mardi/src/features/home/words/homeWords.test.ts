import { describe, expect, it } from "vitest";

import { CLIENT_WORDS } from "./clientWords";
import { PAGE_WORDS } from "./pageWords";
import { SECTION_WORDS } from "./sectionWords";
import { TRUST_WORDS } from "./trustWords";

describe("the trek page's words", () => {
  it("keeps the English as it was", () => {
    expect(SECTION_WORDS.en.meals.budgetAmount(15, 25, "USD")).toBe("$15–$25 a day");
    expect(PAGE_WORDS.en.title.days(1)).toBe("1 Day");
    expect(PAGE_WORDS.en.title.rated(4.9, 5)).toBe("Rated 4.9 out of 5, ");
    expect(PAGE_WORDS.en.title.reviews(1)).toBe("1 review on Google");
    expect(TRUST_WORDS.en.reviews.rating(5)).toBe("5.0");
    expect(TRUST_WORDS.en.stars(4.5, 5)).toBe("4.5 out of 5 stars");
    expect(SECTION_WORDS.en.suitability.grade("", 3, 5)).toBe("Grade 3 of 5");
    expect(CLIENT_WORDS.en.gallery.openPhoto(2, 4, "Low Camp")).toBe("Open photo 2 of 4: Low Camp");
  });

  it("writes German numbers, prices and plurals", () => {
    expect(SECTION_WORDS.de.meals.budgetAmount(15, 25, "EUR")).toBe("15–25 € pro Tag");
    expect(SECTION_WORDS.de.meals.budgetAmount(15, 25, "USD")).toBe("US$ 15–25 pro Tag");
    expect(PAGE_WORDS.de.title.days(5)).toBe("5 Tage");
    expect(PAGE_WORDS.de.title.rated(4.9, 5)).toBe("Bewertet mit 4,9 von 5, ");
    expect(PAGE_WORDS.de.title.reviews(12)).toBe("12 Bewertungen auf Google");
    expect(TRUST_WORDS.de.reviews.rating(4.86)).toBe("4,9");
    expect(TRUST_WORDS.de.stars(4.5, 5)).toBe("4,5 von 5 Sternen");
    expect(SECTION_WORDS.de.suitability.grade("Mittel", 3, 5)).toBe("Mittel · Stufe 3 von 5");
    expect(SECTION_WORDS.de.packing.items(1)).toBe("Gegenstand");
    expect(TRUST_WORDS.de.quote("Langsam gehen")).toBe("„Langsam gehen“");
  });
});
