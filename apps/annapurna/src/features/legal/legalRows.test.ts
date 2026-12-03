import type { WebSitePageRow } from "@ttn/site-data/database.types";
import { describe, expect, it, vi } from "vitest";

import type { SiteSettings } from "@/features/site-settings/types";

import { toLegalDoc } from "./legalRows";

// This website's code with English beside German (as once Sites offers it).
vi.mock("@ttn/config/sites", async (importOriginal) => ({ ...(await importOriginal<object>()), SITE_CODE_LANGUAGES: { annapurna: ["de", "en"] } }));

const text = (value: string) => ({ type: "paragraph", content: [{ type: "text", text: value }] });
const heading = (value: string) => ({ type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: value }] });

const settings = { legalName: "Nikhil Tours", legalForm: "Pvt. Ltd.", officeAddress: "", email: "hello@example.com", phoneDisplay: "", tourismRegistration: "123", licence: "", panNumber: "456" } as SiteSettings;

const row = (body: unknown[], overrides: Partial<WebSitePageRow> = {}) =>
  ({ heading: " Terms ", intro: " Our terms. ", seo_title: "", seo_description: "", published_at: "2026-10-01T00:00:00Z", updated_at: "2026-10-05T00:00:00Z", content: { body: { type: "doc", content: body }, lawyerChecked: false, lastUpdated: "2026-10-20" }, ...overrides }) as unknown as WebSitePageRow;

describe("a legal page", () => {
  it("fills the company's details from Settings, showing a gap for a blank one", () => {
    const doc = toLegalDoc("terms", row([text("{company}, {address}, {email}")]), settings);
    expect(JSON.stringify(doc.lead)).toContain("Nikhil Tours Pvt. Ltd., [OFFICE ADDRESS], hello@example.com");
  });

  it("numbers nothing itself but splits sections with unique anchors", () => {
    const { lead, sections } = toLegalDoc("terms", row([text("Before"), heading("If you cancel"), text("A"), heading("If you cancel"), text("B")]), settings);
    expect(lead).toHaveLength(1);
    expect(sections.map((section) => section.id)).toEqual(["if-you-cancel", "if-you-cancel-2"]);
  });

  it("lists only the registers typed in Settings", () => {
    const body = JSON.stringify(toLegalDoc("impressum", row([text("{registers}")]), settings).lead);
    expect(body).toContain("123");
    expect(body).toContain("456");
    expect(body).not.toContain("Tourismuslizenz");
  });

  it("leaves the registers out when none is typed", () => {
    expect(toLegalDoc("impressum", row([text("{registers}")]), { ...settings, tourismRegistration: "", panNumber: "" }).lead).toEqual([]);
  });

  it("lists only what this website loads in the cookie table", () => {
    const table = JSON.stringify(toLegalDoc("cookies", row([text("{cookieTable}")]), settings).lead);
    expect(table).toContain("Google Maps");
    // Videos and embeds in the blogs load only after a click or consent, but they are listed.
    expect(table).toContain("YouTube, Vimeo, Komoot, Wikiloc und andere");
    expect(table).toContain("Google Tag Manager");
    expect(table).toContain("Google Analytics");
    expect(table).not.toContain("Clarity");
  });

  it("dates the page by its Last updated day, and falls back to the page's words for Google", () => {
    const doc = toLegalDoc("terms", row([]), settings);
    expect(doc.updated).toBe("20. Oktober 2026");
    expect(doc.dates?.modified).toBe("2026-10-20");
    expect(doc.seo).toEqual({ title: "Terms", description: "Our terms." });
  });

  it("uses the Google result when one is typed", () => {
    expect(toLegalDoc("terms", row([], { seo_title: "Booking terms" }), settings).seo.title).toBe("Booking terms");
  });

  it("reminds the owner only while no lawyer has checked it, and survives unreadable content", () => {
    expect(toLegalDoc("terms", row([]), settings).ownerNote).toBeTruthy();
    const checked = row([], { content: { body: { type: "doc", content: [] }, lawyerChecked: true } });
    expect(toLegalDoc("terms", checked, settings).ownerNote).toBeUndefined();
    expect(toLegalDoc("terms", row([], { content: "broken" }), settings).sections).toEqual([]);
  });
});

describe("the language of a legal page", () => {
  it("is the row's: German without one, dated the German way", () => {
    expect(toLegalDoc("terms", row([]), settings)).toMatchObject({ language: "de", updated: "20. Oktober 2026" });
  });

  it("dates an English page the English way", () => {
    expect(toLegalDoc("terms", row([], { locale: "en" }), settings)).toMatchObject({ language: "en", updated: "October 20, 2026" });
  });

  it("writes the cookie table and the registers in English on an English page, listing the same services", () => {
    const english = row([text("{cookieTable}"), text("{registers}")], { locale: "en" });
    const body = JSON.stringify(toLegalDoc("cookies", english, settings).lead);
    expect(body).toContain("Purpose");
    expect(body).toContain("Counts page visits (only with your consent to analytics)");
    expect(body).toContain("YouTube, Vimeo, Komoot, Wikiloc and other services embedded in a blog");
    expect(body).toContain("Department of Tourism, trekking agency registration");
    expect(body).not.toContain("Zweck");
    expect(body).not.toContain("Clarity");
  });

  it("gives the English page its English menu note while no lawyer has checked it", () => {
    expect(toLegalDoc("terms", row([], { locale: "en" }), settings).ownerNote).toMatch(/^Template text\./);
  });
});
