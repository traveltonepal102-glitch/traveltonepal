import type { WebTravelGuideRow } from "@ttn/site-data/database.types";

import { formatGuideDate, toLatestGuides } from "@/features/home/homeRows";

import type { BlogListPost } from "./types";

/** Every blog, newest first, with its author, reading time and date for the list's cards. */
export const toBlogListPosts = (rows: readonly WebTravelGuideRow[], photosBaseUrl: string): BlogListPost[] => {
  const bySlug = new Map(rows.map((row) => [row.slug, row]));
  return toLatestGuides(rows, photosBaseUrl, rows.length).flatMap((guide) => {
    const row = bySlug.get(guide.slug);
    if (!row) return [];
    return [{ ...guide, author: row.author_name.trim(), readMinutes: row.read_minutes, publishedOn: row.published_on, dateLabel: formatGuideDate(row.published_on) }];
  });
};

/** "Start here" on the Blogs page: the website's featured blog, else the first of its "Start here" picks, else none. */
export const featuredBlogSlug = (rows: readonly WebTravelGuideRow[]) => {
  const featured = rows.find((row) => row.is_featured);
  if (featured) return featured.slug;
  const picks = rows.flatMap((row) => (row.start_here_position === null ? [] : [{ slug: row.slug, position: row.start_here_position }]));
  return picks.toSorted((a, b) => a.position - b.position)[0]?.slug ?? null;
};
