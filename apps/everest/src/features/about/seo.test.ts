import { describe, expect, it } from "vitest";

import { aboutJsonLd } from "./seo";
import type { AboutContent } from "./types";

const about = { top: { seo: { title: "Über uns" } } } as unknown as AboutContent;

describe("aboutJsonLd", () => {
  it("names the breadcrumb in German at the main addresses", () => {
    const text = JSON.stringify(aboutJsonLd(about, "de"));
    expect(text).toContain('"name":"Startseite"');
    expect(text).toContain('"name":"Über uns"');
    expect(text).toMatch(/\/ueber-uns"/);
    expect(text).toContain('"inLanguage":"de"');
  });

  it("names the breadcrumb in English at the English addresses", () => {
    const text = JSON.stringify(aboutJsonLd(about, "en"));
    expect(text).toContain('"name":"Home"');
    expect(text).toContain('"name":"About us"');
    expect(text).toMatch(/\/en\/about"/);
    expect(text).toContain('"inLanguage":"en"');
  });
});
