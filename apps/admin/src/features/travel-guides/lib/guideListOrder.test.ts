import { describe, expect, it } from "vitest";

import { formatCalendarDate } from "@/utils/formatDateTime";

import type { ArticleListItem } from "./articleListItem";
import { toGuideOrderItems } from "./guideListOrder";

const guide = (id: string, extra: Partial<ArticleListItem> = {}): ArticleListItem => ({
  id,
  title: id,
  topic: "planning",
  status: "published",
  authorId: null,
  publishedOn: "2026-10-01",
  isFeatured: false,
  startHerePosition: null,
  listPosition: null,
  updatedAt: "2026-10-01T00:00:00Z",
  cover: null,
  feedback: null,
  ...extra,
});

describe("the travel guides in Order on the website", () => {
  it("lists the published guides, newest first (the same day: A–Z), with their saved place", () => {
    const items = toGuideOrderItems([guide("b"), guide("old", { publishedOn: "2025-01-01", listPosition: 0 }), guide("draft", { status: "draft" }), guide("a"), guide("new", { publishedOn: "2026-12-01" })]);
    expect(items.map((item) => [item.id, item.listPosition])).toEqual([
      ["new", null],
      ["a", null],
      ["b", null],
      ["old", 0],
    ]);
    expect(items[0]?.detail).toBe(`${formatCalendarDate("2026-12-01")} · Planning and permits`);
  });
});
