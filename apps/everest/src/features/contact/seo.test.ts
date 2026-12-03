import { describe, expect, it } from "vitest";

import { contactJsonLd } from "./seo";
import type { ContactPageContent } from "./types";

const page = (language: "de" | "en") => ({ language, top: { seo: { title: "Kontakt" } }, faqs: [] }) as unknown as ContactPageContent;

describe("contactJsonLd", () => {
  it("names the breadcrumb in German at the main addresses", () => {
    const text = JSON.stringify(contactJsonLd(page("de")));
    expect(text).toContain('"name":"Startseite"');
    expect(text).toContain('"name":"Kontakt"');
    expect(text).toMatch(/\/kontakt"/);
    expect(text).toContain('"inLanguage":"de"');
  });

  it("names the breadcrumb in English at the English addresses", () => {
    const text = JSON.stringify(contactJsonLd(page("en")));
    expect(text).toContain('"name":"Home"');
    expect(text).toContain('"name":"Contact"');
    expect(text).toMatch(/\/en\/contact"/);
    expect(text).toContain('"inLanguage":"en"');
  });
});
