import { describe, expect, it } from "vitest";

import { readReviewSettingsForm } from "./reviewSettingsSchema";

const formData = (fields: Record<string, string>) => {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.set(name, value);
  return data;
};

const FORM = { style: "google", businessName: " Trek Langtang Private Limited ", businessUrl: "https://www.google.com/maps/place/Trek+Langtang", rating: "", reviewCount: "" };

describe("readReviewSettingsForm", () => {
  it("reads the look and the business without a rating", () => {
    expect(readReviewSettingsForm(formData(FORM))).toEqual({
      ok: true,
      settings: { style: "google", business: { name: "Trek Langtang Private Limited", url: FORM.businessUrl, rating: null, reviewCount: null } },
    });
  });

  it("reads the rating with its count, written the German or English way", () => {
    const result = readReviewSettingsForm(formData({ ...FORM, rating: "4,9", reviewCount: "1,234" }));
    expect(result.ok && result.settings.business).toMatchObject({ rating: 4.9, reviewCount: 1234 });
  });

  it("has no business when its name and link are both empty", () => {
    expect(readReviewSettingsForm(formData({ style: "site", businessName: "", businessUrl: "", rating: "", reviewCount: "" }))).toEqual({ ok: true, settings: { style: "site", business: null } });
  });

  it("asks for the name with the link, both numbers, a real rating and a secure link", () => {
    const result = readReviewSettingsForm(formData({ ...FORM, businessName: " ", businessUrl: "http://example.com", rating: "4.95", reviewCount: "" }));
    expect(result.ok).toBe(false);
    if (!result.ok) expect(Object.keys(result.fieldErrors).sort()).toEqual(["businessName", "businessUrl", "rating", "reviewCount"]);
  });

  it("refuses a rating without a business, and an unknown look", () => {
    const result = readReviewSettingsForm(formData({ style: "fancy", businessName: "", businessUrl: "", rating: "4.9", reviewCount: "10" }));
    expect(result.ok).toBe(false);
    if (!result.ok) expect(Object.keys(result.fieldErrors).sort()).toEqual(["businessName", "style"]);
  });
});
