import { describe, expect, it } from "vitest";

import { readJsonEntry } from "@/features/json-entry/lib/readJsonEntry";

import { articleSchema } from "../schemas/articleSchema";
import { BLOG_ENTRY } from "./blogEntry";
import { toArticleForm } from "./toArticleForm";

/** The blog JSON as the editor's schema reads it after the JSON check. */
const editorValuesOf = (json: Record<string, unknown>) => {
  const entry = readJsonEntry(JSON.stringify(json), BLOG_ENTRY, ["en"]);
  if (!entry.isOk) throw new Error(entry.problems.join("\n"));
  return articleSchema.safeParse(toArticleForm(entry.values));
};

describe("a blog JSON saved as a draft", () => {
  const sample = BLOG_ENTRY.sample;

  it("passes the travel guide editor's own checks, as a draft with every section", () => {
    const parsed = editorValuesOf(sample);
    if (!parsed.success) throw new Error(JSON.stringify(parsed.error.issues, null, 2));
    const article = parsed.data;
    expect(article).toMatchObject({ title: sample.title, slug: sample.slug, status: "draft", authorId: null, coverPhotoId: null });
    expect(article.sections.map((section) => section.type)).toEqual((sample.sections as { type: string }[]).map((section) => section.type));
    expect(article.facts).toHaveLength((sample.facts as unknown[]).length);
  });

  it("keeps a table's header, rows and row headings", () => {
    const parsed = editorValuesOf({
      ...sample,
      sections: [{ type: "table", header: ["Month", "Weather"], rows: [["April", "Warm"], ["May", "Hot"]], firstColumnIsHeading: true }],
    });
    if (!parsed.success) throw new Error(JSON.stringify(parsed.error.issues, null, 2));
    expect(parsed.data.sections[0]).toMatchObject({ type: "table", hasHeader: true, hasFooter: false, hasRowHeadings: true, header: ["Month", "Weather"], footer: ["", ""] });
  });

  it("takes the 12 months when given", () => {
    const months = Array.from({ length: 12 }, () => ({ rating: "best", onTheTrail: "Clear", crowds: "low" }));
    const parsed = editorValuesOf({ ...sample, months });
    if (!parsed.success) throw new Error(JSON.stringify(parsed.error.issues, null, 2));
    expect(parsed.data.months[0]).toEqual({ rating: "best", onTheTrail: "Clear", crowds: "low" });
  });
});
