import type { WebTravelGuidePageRow } from "@ttn/site-data/database.types";
import { describe, expect, it } from "vitest";

import type { HomeTrekCard } from "@/features/home/types";
import { SITE_NAME } from "@/lib/site";

import { FAQ_ID, QUICK_ANSWER_ID, toBlogArticle, toBlogToc } from "./blogArticleRows";

const doc = { type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text: "Words" }] }] };
const page = {
  locale: "en",
  main_slug: "permits",
  slug: "permits",
  title: " Permits ",
  intro: " The intro ",
  topic: "planning",
  cover_id: "cover",
  cover_width: 1200,
  cover_height: 800,
  cover_variant_widths: [800],
  cover_placeholder: "",
  cover_place: "Samagaun",
  cover_alt: "",
  cover_file_name: null,
  published_on: "2026-10-25",
  updated_on: null,
  read_minutes: 6,
  month_ratings: null,
  month_notes: null,
  facts: [{ icon: "water_drop", label: "Rain", value: "Low" }],
  sections: [
    { type: "quick", content: { body: doc } },
    { type: "text", content: { heading: "Which permits", body: doc } },
    { type: "faq", content: { items: [{ question: "Why?", answer: doc }] } },
    { type: "trek", trek_slug: "unpublished", content: {} },
  ],
  author: null,
  checker: null,
  main_trek_slug: "circuit",
  photo_trek_slug: null,
  related_slugs: [],
  region_slugs: [],
  highlight_tag: "",
  updated_line: "",
  seo_title: "",
  seo_description: "",
  share_id: null,
  help_heading: "",
  help_text: "",
  help_message: "",
  show_sidebar: true,
} as unknown as WebTravelGuidePageRow;

const trek = { slug: "circuit", mainSlug: "circuit", language: "en", name: "Circuit" } as HomeTrekCard;
const source = { page, treks: [trek], guides: [], photosBaseUrl: "https://photos", filesBaseUrl: "https://files", isLive: true, isHidden: false };

describe("toBlogArticle", () => {
  it("can't show without a title or a cover", () => {
    expect(toBlogArticle({ ...source, page: { ...page, title: " " } })).toBeUndefined();
    expect(toBlogArticle({ ...source, page: { ...page, cover_id: null } })).toBeUndefined();
  });

  it("reads the words and the contents list", () => {
    const blog = toBlogArticle(source);
    expect(blog).toMatchObject({ title: "Permits", intro: "The intro", topicLabel: "Planning", publishedLabel: "Oct 25, 2026", showSidebar: true });
    expect(blog?.toc.map((link) => link.id)).toEqual([QUICK_ANSWER_ID, "which-permits", FAQ_ID]);
    expect(blog?.faqs.map((faq) => faq.question)).toEqual(["Why?"]);
  });

  it("leaves out a trek block whose trek isn't published", () => {
    expect(toBlogArticle(source)?.blocks.some((block) => block.type === "trek")).toBe(false);
  });

  it("has its main trek beside it only while that trek is published", () => {
    expect(toBlogArticle(source)?.mainTrek).toBe(trek);
    expect(toBlogArticle({ ...source, page: { ...page, main_trek_slug: "unpublished" } })?.mainTrek).toBeUndefined();
  });

  it("shows each fact in this website's icons", () => {
    expect(toBlogArticle(source)?.facts).toEqual([{ icon: "drop", label: "Rain", value: "Low" }]);
  });

  it("falls back to the team, the page's words and the default help box", () => {
    const blog = toBlogArticle(source);
    expect(blog?.author.isOurTeam).toBe(true);
    expect(blog?.seo).toMatchObject({ title: "Permits", description: "The intro" });
    expect(blog?.helpBox.heading.length).toBeGreaterThan(0);
  });

  it("says 'updated' only for a later date, and keeps a general blog's sidebar off", () => {
    expect(toBlogArticle(source)?.updatedLabel).toBeUndefined();
    expect(toBlogArticle({ ...source, page: { ...page, updated_on: "2026-11-02", show_sidebar: false } })).toMatchObject({ updatedLabel: "Nov 2, 2026", showSidebar: false });
  });

  it("dates a German blog the German way and finds its treks by their main slug", () => {
    const german = { ...page, locale: "de", slug: "genehmigungen", sections: [...(page.sections as unknown[]), { type: "trek", trek_slug: "circuit", content: {} }] } as unknown as WebTravelGuidePageRow;
    const germanTrek = { ...trek, slug: "rundweg", href: "/de/rundweg", language: "de" } as HomeTrekCard;
    const blog = toBlogArticle({ ...source, page: german, treks: [germanTrek] });
    expect(blog).toMatchObject({ language: "de", mainSlug: "permits", publishedLabel: "25. Okt. 2026", mainTrek: { slug: "rundweg" } });
    expect(blog?.blocks.find((block) => block.type === "trek")).toMatchObject({ trek: { href: "/de/rundweg", language: "de" } });
  });

  it("words a German blog's contents, team, topic and help box in German", () => {
    const blog = toBlogArticle({ ...source, page: { ...page, locale: "de", slug: "genehmigungen" } as WebTravelGuidePageRow });
    expect(blog).toMatchObject({ topicLabel: "Planung", author: { name: `Team von ${SITE_NAME}` } });
    expect(blog?.toc.map((link) => link.label)).toEqual(["Kurz gesagt", "Which permits", "Häufige Fragen"]);
    expect(blog?.helpBox.message).not.toBe(toBlogArticle(source)?.helpBox.message);
  });
});

describe("toBlogToc", () => {
  it("skips small headings", () => {
    expect(toBlogToc([{ type: "heading", id: "a", level: "h2", heading: "A", tocLabel: "A" }, { type: "heading", id: "b", level: "h3", heading: "B", tocLabel: "B" }], "en")).toEqual([{ id: "a", label: "A" }]);
  });

  it("names the quick answer and the questions in the page's language", () => {
    const blocks = [{ type: "quick" }, { type: "faq" }] as unknown as Parameters<typeof toBlogToc>[0];
    expect(toBlogToc(blocks, "en").map((link) => link.label)).toEqual(["Quick answer", "Questions"]);
    expect(toBlogToc(blocks, "de").map((link) => link.label)).toEqual(["Kurz gesagt", "Häufige Fragen"]);
  });
});
