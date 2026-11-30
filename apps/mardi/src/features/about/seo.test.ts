import { describe, expect, it } from "vitest";

import { aboutJsonLd } from "./seo";
import type { AboutContent } from "./types";

const about = { top: { seo: { title: "About Mardi Trekking" } }, founder: { name: "Sandip", role: "Founder" } } as unknown as AboutContent;

describe("aboutJsonLd", () => {
  it("names the breadcrumb in English", () => {
    const text = JSON.stringify(aboutJsonLd(about, "en"));
    expect(text).toContain('"name":"About us"');
    expect(text).toContain('"name":"Home"');
  });

  it("names the breadcrumb in German at the German address", () => {
    const text = JSON.stringify(aboutJsonLd(about, "de"));
    expect(text).toContain('"name":"Über uns"');
    expect(text).toContain('"name":"Startseite"');
    expect(text).toContain("/de/ueber-uns");
  });
});
