"use client";

import { blogsPagePath } from "@/lib/routes";

import { EMPTY_BLOG_FILTERS, blogTopics, toBlogPage } from "../blogFiltering";
import type { BlogFilters } from "../blogFiltering";
import { useBlogFilters } from "../hooks/useBlogFilters";
import type { BlogListItem } from "../types";
import { BlogEmptyState } from "./BlogEmptyState";
import { BlogPagination } from "./BlogPagination";
import { BlogPostCard } from "./BlogPostCard";
import { BlogTopics } from "./BlogTopics";

const LIST_ID = "blog-list";

const countWords = (total: number) => `${total} ${total === 1 ? "guide" : "guides"}`;

/** "2 guides match “permit” in Planning", or how many there are and which page this is. */
const statusLine = (total: number, q: string, topicLabel: string | undefined, page: number, pageCount: number) => {
  const where = topicLabel ? ` in ${topicLabel}` : "";
  if (q) return `${countWords(total)} ${total === 1 ? "matches" : "match"} “${q}”${where}`;
  return `${countWords(total)}${where}${pageCount > 1 ? `, page ${page} of ${pageCount}` : ""}`;
};

type ViewProps = {
  guides: readonly BlogListItem[];
  /** The page of the whole list this address is (1 on /blogs itself). */
  listPage: number;
  filters: BlogFilters;
  onChange?: (next: BlogFilters, history: "push" | "replace") => void;
};

/**
 * "All guides" on white (design: Blog): the topics, the cards and the pages. The whole list is real pages, each with its
 * address and links to the others, so a crawler gets on every address what a visitor sees. A search or a topic narrows
 * the list in the browser only: its controls are buttons, so no address is offered that the server doesn't build.
 */
const BlogExplorerView = ({ guides, listPage, filters, onChange }: ViewProps) => {
  const topics = blogTopics(guides);
  const isNarrowed = Boolean(filters.q || filters.topic);
  const { items, page, pageCount, total, isFiltering } = toBlogPage(guides, isNarrowed ? filters : { ...EMPTY_BLOG_FILTERS, page: listPage });
  const topicLabel = topics.find((topic) => topic.id === filters.topic)?.label;

  const showPage = (number: number) => {
    onChange?.({ ...filters, page: number }, "push");
    document.getElementById(LIST_ID)?.scrollIntoView();
  };

  return (
    <section id={LIST_ID} aria-labelledby="all-guides-h" className="border-0 border-y border-solid border-line bg-snow py-[clamp(48px,7vw,80px)]">
      <div className="wrap flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2 id="all-guides-h">{filters.q ? "Search results" : "All guides"}</h2>
          <p role="status" className="text-sm text-muted">
            {statusLine(total, filters.q, topicLabel, page, pageCount)}
          </p>
        </div>
        {topics.length > 1 && <BlogTopics topics={topics} current={filters.topic} onChoose={onChange && ((topic) => onChange({ ...filters, topic, page: 1 }, "replace"))} />}
        {total === 0 ? (
          <BlogEmptyState q={filters.q} isFiltering={isFiltering} onClear={() => onChange?.(EMPTY_BLOG_FILTERS, "replace")} />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((guide) => (
              <BlogPostCard key={guide.slug} guide={guide} />
            ))}
          </div>
        )}
        {isNarrowed ? <BlogPagination page={page} pageCount={pageCount} onChoose={showPage} /> : <BlogPagination page={page} pageCount={pageCount} hrefFor={blogsPagePath} />}
      </div>
    </section>
  );
};

type BlogExplorerProps = { guides: readonly BlogListItem[]; listPage: number };

/** The guides with their pages, and the topics and search that follow the address's query. */
export const BlogExplorer = ({ guides, listPage }: BlogExplorerProps) => {
  const { filters, go } = useBlogFilters(blogTopics(guides).map((topic) => topic.id));
  return <BlogExplorerView guides={guides} listPage={listPage} filters={filters} onChange={go} />;
};

/** The pre-rendered version (the query isn't known when the page is built): this page of the whole list. */
export const BlogExplorerStatic = ({ guides, listPage }: BlogExplorerProps) => <BlogExplorerView guides={guides} listPage={listPage} filters={EMPTY_BLOG_FILTERS} />;
