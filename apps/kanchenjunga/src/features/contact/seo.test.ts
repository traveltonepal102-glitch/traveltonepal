import { describe, expect, it } from "vitest";

import { contactJsonLd } from "./seo";
import type { ContactPageContent } from "./types";

const page = { top: { seo: { title: "Contact" } }, faqs: [] } as unknown as ContactPageContent;

describe("contactJsonLd", () => {
  it("names the breadcrumb in English at the main addresses", () => {
    const text = JSON.stringify(contactJsonLd(page, "en"));
    expect(text).toContain('"name":"Home"');
    expect(text).toContain('"inLanguage":"en"');
  });

  it("names the breadcrumb in German at the German addresses", () => {
    const text = JSON.stringify(contactJsonLd(page, "de"));
    expect(text).toContain('"name":"Startseite"');
    expect(text).toContain('"name":"Kontakt"');
    expect(text).toMatch(/\/de\/kontakt"/);
  });
});
