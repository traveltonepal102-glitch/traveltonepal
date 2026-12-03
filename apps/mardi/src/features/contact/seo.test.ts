import { describe, expect, it } from "vitest";

import { contactJsonLd } from "./seo";
import type { ContactPageContent } from "./types";

const page = { top: { seo: { title: "Contact Mardi Trekking" } }, faqs: [] } as unknown as ContactPageContent;

describe("contactJsonLd", () => {
  it("names the breadcrumb in English", () => {
    const text = JSON.stringify(contactJsonLd(page, "en"));
    expect(text).toContain('"name":"Contact"');
    expect(text).not.toContain("FAQPage");
  });

  it("names the breadcrumb in German at the German address", () => {
    const text = JSON.stringify(contactJsonLd(page, "de"));
    expect(text).toContain('"name":"Kontakt"');
    expect(text).toContain('"name":"Startseite"');
    expect(text).toContain("/de/kontakt");
  });
});
