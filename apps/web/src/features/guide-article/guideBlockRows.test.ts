import { toEmbed } from "@ttn/config/embeds";
import { hasCustomHtml, prepareCustomHtml } from "@ttn/ui/lib/customHtml";
import { describe, expect, it } from "vitest";

import type { TrekSummary } from "@/features/treks/types";

import { articleToc } from "./guideArticles";
import { toBlock, withAnchors } from "./guideBlockRows";
import { readSections } from "./guidePageJson";

const trek: TrekSummary = {
  slug: "langtang-valley",
  name: "Langtang Valley trek",
  region: "Langtang",
  regionSlug: "langtang",
  route: [{ slug: "langtang", name: "Langtang" }],
  summary: "",
  days: 10,
  maxAltitudeM: 4773,
  difficulty: "Moderate",
  seasonLabel: "Mar–May, Oct–Nov",
  seasons: ["spring", "autumn"],
  tags: ["classic"],
  isPopular: true,
  hasPage: true,
};

const CONTEXT = { treks: [trek], title: "Best time to trek Langtang", photosBaseUrl: "https://photos.example", filesBaseUrl: "https://photos.example/trek-files", hasMonths: false };

/** One section as web_travel_guide_pages sends it, as a block. */
const blockOf = (type: string, content: Record<string, unknown>, extra: Record<string, unknown> = {}) => {
  const [section] = readSections([{ type, settings: {}, content, trek_slug: null, trek_slugs: [], guides: [], photos: [], days: [], ...extra }]);
  return toBlock(section, CONTEXT);
};

const day = (number: number, place: string, altitude: number | null) => ({
  place,
  title: `Day ${number}`,
  subtitle: "",
  duration: "",
  altitude_m: altitude,
  sleep_altitude_m: null,
  is_high_point: false,
  day_number: number,
  description: null,
});

describe("table sections", () => {
  it("makes every row as wide as the widest, leaving out empty rows and an empty header or footer", () => {
    expect(blockOf("table", { heading: "Walking times", header: ["From", "To", ""], rows: [["Syabrubesi", "Lama Hotel"], ["", ""], ["Lama Hotel", "Langtang", "6 h"]], footer: ["", "", ""] }, { settings: { hasRowHeadings: true } })).toEqual({
      type: "table",
      heading: "Walking times",
      header: ["From", "To", ""],
      rows: [
        ["Syabrubesi", "Lama Hotel", ""],
        ["Lama Hotel", "Langtang", "6 h"],
      ],
      footer: [],
      hasRowHeadings: true,
    });
    expect(blockOf("table", { header: ["A"], rows: [[""]], footer: [] })).toBeUndefined();
  });
});

describe("custom HTML", () => {
  it("shows the HTML as pasted, and leaves out a section with only comments or spaces", () => {
    const map = '<iframe src="https://www.google.com/maps/embed?pb=!1m10" width="600" height="450" style="border:0;" loading="lazy"></iframe>';
    expect(blockOf("html", { html: `  ${map}\n` })).toEqual({ type: "html", html: map });
    expect(blockOf("html", { html: '<style>.act{color:red}</style><svg viewBox="0 0 10 10"></svg><button type="button">°C</button>' })).toEqual({
      type: "html",
      html: '<style>.act{color:red}</style><svg viewBox="0 0 10 10"></svg><button type="button">°C</button>',
    });
    expect(blockOf("html", { html: "<!-- chart comes later -->\n " })).toBeUndefined();
    expect(hasCustomHtml("<!-- not closed")).toBe(false);
  });

  it("makes JavaScript inert until CustomHtml runs it, and leaves data scripts for Google", () => {
    expect(prepareCustomHtml('<p>Hi</p><script>draw();</script>')).toBe('<p>Hi</p><script type="text/x-custom-html">draw();</script>');
    expect(prepareCustomHtml("<script type='module' src=\"https://x.example/a.js\"></script>")).toBe(
      '<script type="text/x-custom-html" data-custom-html-type="module" src="https://x.example/a.js"></script>',
    );
    expect(prepareCustomHtml('<SCRIPT TYPE="text/javascript" defer>a()</SCRIPT>')).toBe('<script type="text/x-custom-html" defer>a()</SCRIPT>');
    const dataset = '<script type="application/ld+json">{"@type":"Dataset"}</script>';
    expect(prepareCustomHtml(dataset)).toBe(dataset);
  });

  it("finds the next script only after the one before has ended", () => {
    expect(prepareCustomHtml('<script>var s = "<script>";</script><script>b()</script>')).toBe(
      '<script type="text/x-custom-html">var s = "<script>";</script><script type="text/x-custom-html">b()</script>',
    );
    expect(prepareCustomHtml("<p>a</p><script>unclosed(")).toBe('<p>a</p><script type="text/x-custom-html">unclosed(');
  });
});

describe("embeds", () => {
  it("takes the iframe code or a page link of an allowed service, as its embed address", () => {
    expect(toEmbed('<iframe src="https://www.google.com/maps/d/embed?mid=1AbC_d-e&amp;ehbc=2E312F" width="640" height="480"></iframe>')?.url).toBe(
      "https://www.google.com/maps/d/embed?mid=1AbC_d-e&ehbc=2E312F",
    );
    expect(toEmbed("https://www.google.com/maps/d/u/0/viewer?mid=1AbC&ll=27.7%2C85.3&z=10#x")?.url).toBe("https://www.google.com/maps/d/embed?mid=1AbC&ll=27.7%2C85.3&z=10");
    expect(toEmbed("https://vimeo.com/76979871")).toMatchObject({ url: "https://player.vimeo.com/video/76979871?dnt=1", provider: { name: "Vimeo", kind: "video" } });
    expect(toEmbed('<iframe src="https://www.komoot.com/tour/123456/embed?profile=1"></iframe>')?.provider.name).toBe("Komoot");
    expect(toEmbed("https://www.wikiloc.com/wikiloc/embedv2.do?id=987&elevation=on")?.provider.name).toBe("Wikiloc");
  });

  it("takes any other https address, named by its domain", () => {
    expect(toEmbed('<iframe src="https://www.alltrails.com/widget/map/123?u=m" width="600"></iframe>')).toEqual({ url: "https://www.alltrails.com/widget/map/123?u=m", provider: { id: "other", name: "alltrails.com", company: "alltrails.com", kind: "content" } });
    expect(toEmbed("https://www.google.com.evil.example/maps/embed#x")?.provider.id).toBe("other");
  });

  it("refuses plain http, credentials, ports and anything that isn't an address", () => {
    for (const pasted of ["http://www.google.com/maps/embed?pb=1", "https://user@www.google.com/maps/embed", "https://maps.example:8443/embed", "https://localhost/embed", "javascript:alert(1)", ""]) {
      expect(toEmbed(pasted)).toBeNull();
    }
  });

  it("checks the saved address again, with its service's plain details and height", () => {
    expect(blockOf("embed", { title: "", caption: "Our route" }, { settings: { url: "https://www.google.com/maps/d/embed?mid=1AbC", height: "tall" } })).toEqual({
      type: "embed",
      url: "https://www.google.com/maps/d/embed?mid=1AbC",
      service: { name: "Google Maps", company: "Google", kind: "map" },
      height: 600,
      title: "Google Maps",
      caption: "Our route",
    });
    expect(blockOf("embed", { title: "Route" }, { settings: { url: "https://maps.example/embed", height: "short" } })).toMatchObject({ service: { name: "maps.example", kind: "content" }, height: 320 });
    expect(blockOf("embed", { title: "Route" }, { settings: { url: "http://maps.example/embed", height: "short" } })).toBeUndefined();
  });
});

describe("file sections", () => {
  const path = "guide-files/00000000-0000-4000-8000-000000000001/langtang-packing-list.pdf";

  it("links to an uploaded PDF with its title, description, size and format", () => {
    expect(blockOf("file", { title: "Packing list", description: "One page" }, { settings: { path, byteSize: 1_258_291 } })).toEqual({
      type: "file",
      url: `https://photos.example/trek-files/${path}`,
      title: "Packing list",
      description: "One page",
      size: "1.2 MB",
      format: "PDF",
      category: "pdf",
      opensInBrowser: true,
    });
    expect(blockOf("file", { title: "Packing list" }, { settings: { path, byteSize: 86_000 } })).toMatchObject({ description: "", size: "84 KB" });
    expect(blockOf("file", { title: "Packing list" }, { settings: { path } })).toMatchObject({ size: "" });
  });

  it("names other formats by their ending: a spreadsheet is saved, a recording opens", () => {
    const folder = "guide-files/00000000-0000-4000-8000-000000000001";
    expect(blockOf("file", { title: "Prices" }, { settings: { path: `${folder}/prices-2026.xlsx` } })).toMatchObject({ format: "XLSX", category: "spreadsheet", opensInBrowser: false });
    expect(blockOf("file", { title: "Guide" }, { settings: { path: `${folder}/audio-guide.mp3` } })).toMatchObject({ format: "MP3", category: "audio", opensInBrowser: true });
    expect(blockOf("file", { title: "Maps" }, { settings: { path: `${folder}/maps.7z` } })).toMatchObject({ format: "7Z", category: "archive" });
  });

  it("leaves out a file without a title or with an address an upload never hands out", () => {
    expect(blockOf("file", { title: "" }, { settings: { path } })).toBeUndefined();
    expect(blockOf("file", { title: "Map" }, { settings: { path: "https://evil.example/x.pdf" } })).toBeUndefined();
    expect(blockOf("file", { title: "Map" }, { settings: { path: "guide-files/../../photos/secret.pdf" } })).toBeUndefined();
    expect(blockOf("file", { title: "Page" }, { settings: { path: "guide-files/00000000-0000-4000-8000-000000000001/page.html" } })).toBeUndefined();
  });
});

describe("altitude chart sections", () => {
  it("shows a published trek's days that have an altitude, two at least", () => {
    const days = [day(1, "Syabrubesi", 1460), day(2, "Lama Hotel", 2480), day(3, "Rest", null), day(4, "Langtang", 3430)];
    const block = blockOf("altitude", { heading: "How high you sleep" }, { trek_slug: "langtang-valley", days });
    expect(block).toMatchObject({ type: "altitude", heading: "How high you sleep", trek: { slug: "langtang-valley" } });
    expect(block?.type === "altitude" && block.days.map((item) => item.place)).toEqual(["Syabrubesi", "Lama Hotel", "Langtang"]);
    expect(blockOf("altitude", {}, { trek_slug: "langtang-valley", days: days.slice(0, 1) })).toBeUndefined();
    expect(blockOf("altitude", {}, { trek_slug: "not-published", days })).toBeUndefined();
  });
});

describe("heading sections", () => {
  it("shows a heading with its level, the heading as its short name when none is written", () => {
    expect(blockOf("heading", { heading: "Walking times", tocLabel: "" }, { settings: { level: "h2" } })).toEqual({ type: "heading", id: "", level: "h2", heading: "Walking times", tocLabel: "Walking times" });
    expect(blockOf("heading", { heading: "Day one", tocLabel: "" }, { settings: { level: "h3" } })).toMatchObject({ level: "h3" });
    expect(blockOf("heading", { heading: "Day one" }, { settings: { level: "h9" } })).toMatchObject({ level: "h2" });
    expect(blockOf("heading", { heading: "" }, { settings: { level: "h2" } })).toBeUndefined();
  });

  it("lists H2 headings in the contents with their anchors, not H3 ones", () => {
    const blocks = withAnchors([
      { type: "heading", id: "", level: "h2", heading: "Walking times", tocLabel: "Times" },
      { type: "heading", id: "", level: "h3", heading: "Day one", tocLabel: "Day one" },
      { type: "heading", id: "", level: "h2", heading: "Walking times", tocLabel: "Times" },
    ]);
    expect(articleToc({ blocks })).toEqual([
      { id: "walking-times", label: "Times" },
      { id: "walking-times-2", label: "Times" },
    ]);
  });
});
