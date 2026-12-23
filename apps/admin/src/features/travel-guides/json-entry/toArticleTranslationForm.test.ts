import { describe, expect, it } from "vitest";

import { toArticleTranslationForm } from "./toArticleTranslationForm";
import { toArticleForm } from "./toArticleForm";

const ID = "00000000-0000-4000-8000-000000000001";
const months = (rating: string, note: string) => Array.from({ length: 12 }, () => ({ rating, onTheTrail: note }));

describe("a blog post's text in another language", () => {
  it("keeps the main language's shared choices and month ratings, with its own words", () => {
    const main = toArticleForm({ title: "Main", slug: "main", topic: "planning", sections: [{ type: "callout", tone: "warning", body: "x" }], months: months("best", "Dry") });
    const other = toArticleForm({ title: "Andere", slug: "andere", topic: "health", sections: [{ type: "callout", tone: "note", body: "y" }], months: months("avoid", "Trocken") });
    const form = toArticleTranslationForm(main, other, [ID]);
    expect([form.title, form.slug, form.topic]).toEqual(["Andere", "main", "planning"]);
    expect(JSON.parse(form.sections)).toEqual([{ id: ID, type: "callout", tone: "warning", body: "y" }]);
    expect(JSON.parse(form.months)[0]).toEqual({ rating: "best", onTheTrail: "Trocken", crowds: "" });
  });

  it("has no months when the main language has none", () => {
    const main = toArticleForm({ title: "Main", sections: [] });
    const other = toArticleForm({ title: "Andere", sections: [], months: months("good", "Nass") });
    expect(toArticleTranslationForm(main, other, []).months).toBe("");
  });
});
