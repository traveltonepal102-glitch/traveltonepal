"use client";

import { useBlogFilters } from "../hooks/useBlogFilters";
import { BlogSearchBox } from "./BlogSearchBox";

/**
 * The search under the page's title, kept in the address's `?q=` like the list below it (BlogExplorer reads the same
 * address), so a search sent from elsewhere (the 404 page) arrives typed in.
 */
export const BlogSearch = ({ topics }: { topics: readonly string[] }) => {
  const { filters, go } = useBlogFilters(topics);
  return <BlogSearchBox value={filters.q} onSearch={(q) => go({ ...filters, q: q.trim(), page: 1 }, "replace")} />;
};
