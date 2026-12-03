import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { WebTravelGuideRow } from "@ttn/site-data/database.types";

import { toLatestGuides } from "@/features/home/homeRows";
import { formatDay } from "@/lib/format";

import type { BlogListPost } from "./types";

/** Every blog, newest first, with its author, reading time and date (in the page's `language`) for the list's cards. */
export const toBlogListPosts = (rows: readonly WebTravelGuideRow[], photosBaseUrl: string, language: SiteLanguage): BlogListPost[] => {
  const byMainSlug = new Map(rows.map((row) => [row.main_slug, row]));
  return toLatestGuides(rows, photosBaseUrl, language, rows.length).flatMap((guide) => {
    const row = byMainSlug.get(guide.mainSlug);
    if (!row) return [];
    return [{ ...guide, author: row.author_name.trim(), readMinutes: row.read_minutes, publishedOn: row.published_on, dateLabel: formatDay(row.published_on, language) }];
  });
};

/** "Start here" on the Blogs page: the website's featured blog, else the first of its "Start here" picks, else none. */
export const featuredBlogSlug = (rows: readonly WebTravelGuideRow[]) => {
  const featured = rows.find((row) => row.is_featured);
  if (featured) return featured.slug;
  const picks = rows.flatMap((row) => (row.start_here_position === null ? [] : [{ slug: row.slug, position: row.start_here_position }]));
  return picks.toSorted((a, b) => a.position - b.position)[0]?.slug ?? null;
};
