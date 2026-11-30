import type { WebSiteSettingsRow } from "@ttn/site-data/database.types";
import { describe, expect, it } from "vitest";

import { toSiteSettings } from "./siteSettingsRows";

const row = {
  phone_number: "9851000000",
  phone_country_code: "977",
  office_address: "Thamel, Kathmandu",
  google_maps_embed_url: "",
  google_maps_url: "",
  office_days: [0, 1, 2, 3, 4, 5],
  office_opens: "09:00",
  office_closes: "18:00",
  email: "info@example.com",
  facebook_url: "https://facebook.com/x",
  instagram_url: "",
  youtube_url: "",
  linkedin_url: "",
  tripadvisor_url: "http://not-secure.example",
  reply_languages: [" English ", ""],
  legal_name: "",
  legal_form: "",
  tourism_licence: "",
  tourism_registration: "",
  pan_number: "",
  staff_insurer: "",
  memberships: [],
  founded_year: null,
  share_id: null,
  certificate_id: "scan",
  certificate_variant_widths: [480],
  certificate_file_name: null,
  pan_certificate_id: null,
  pan_certificate_variant_widths: null,
  pan_certificate_file_name: null,
  google_business_url: "",
  google_review_url: "",
} as unknown as WebSiteSettingsRow;

const NOW = new Date("2026-11-30T00:00:00Z");

describe("toSiteSettings", () => {
  it("writes the office hours in German on a German page, in English on an English page", () => {
    expect(toSiteSettings(row, NOW, "https://photos", "de").officeHours).toBe("Sonntag bis Freitag, 9:00–18:00 (Ortszeit Nepal)");
    expect(toSiteSettings(row, NOW, "https://photos", "en").officeHours).toBe("Sunday to Friday, 9:00–18:00 (Nepal time)");
  });

  it("keeps only secure social links, and names the reply languages in German", () => {
    const settings = toSiteSettings(row, NOW, "https://photos", "de");
    expect(settings.social).toEqual([{ label: "Facebook", href: "https://facebook.com/x" }]);
    expect(settings.replyLanguages).toEqual(["Englisch"]);
    expect(settings.phoneDisplay).toBe("+977 9851000000");
    expect(settings.certificate?.alt).toBe("Registrierungsurkunde");
  });

  it("names the reply languages and the scans in English on an English page", () => {
    const settings = toSiteSettings(row, NOW, "https://photos", "en");
    expect(settings.replyLanguages).toEqual(["English"]);
    expect(settings.certificate?.alt).toBe("Registration certificate");
  });
});
