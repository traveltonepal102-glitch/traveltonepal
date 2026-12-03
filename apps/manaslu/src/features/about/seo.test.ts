import { describe, expect, it } from "vitest";

import { aboutJsonLd } from "./seo";
import type { AboutContent } from "./types";

const about = { top: { seo: { title: "About us" } } } as unknown as AboutContent;

describe("aboutJsonLd", () => {
  it("names the breadcrumb in English at the main addresses", () => {
    const text = JSON.stringify(aboutJsonLd(about, "en"));
    expect(text).toContain('"name":"About us"');
    expect(text).toContain('"inLanguage":"en"');
  });

  it("names the breadcrumb in German at the German addresses", () => {
    const text = JSON.stringify(aboutJsonLd(about, "de"));
    expect(text).toContain('"name":"Startseite"');
    expect(text).toContain('"name":"Über uns"');
    expect(text).toMatch(/\/de\/ueber-uns"/);
  });
});
