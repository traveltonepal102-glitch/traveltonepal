"use client";

import { useBlogFilters } from "../hooks/useBlogFilters";
import { BlogSearchBox } from "./BlogSearchBox";

/** The search in the page's top, following the address's query as the list below does (both read the same address). */
export const BlogTopSearch = ({ topics }: { topics: readonly string[] }) => {
  const { filters, go } = useBlogFilters(topics);
  return <BlogSearchBox value={filters.q} onSearch={(q) => go({ ...filters, q: q.trim(), page: 1 }, "replace")} />;
};
