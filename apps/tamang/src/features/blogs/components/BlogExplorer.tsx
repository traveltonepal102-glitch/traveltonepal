"use client";

import { useLanguage } from "@/lib/i18n/useLanguage";
import { blogsPagePath } from "@/lib/routes";

import { EMPTY_BLOG_FILTERS, blogTopics, toBlogPage } from "../blogFiltering";
import type { BlogFilters } from "../blogFiltering";
import { BLOGS_WORDS } from "../blogsWords";
import { useBlogFilters } from "../hooks/useBlogFilters";
import type { BlogListItem } from "../types";
import { BlogEmptyState } from "./BlogEmptyState";
import { BlogPagination } from "./BlogPagination";
import { BlogPostCard } from "./BlogPostCard";
import { BlogTopics } from "./BlogTopics";

const LIST_ID = "blog-list";

type ViewProps = {
  guides: readonly BlogListItem[];
  /** The page of the whole list this address is (1 on /blogs itself). */
  listPage: number;
  filters: BlogFilters;
  onChange?: (next: BlogFilters, history: "push" | "replace") => void;
};

/**
 * The guides (design: Guides): the topics with how many there are, the cards three across and the pages. The whole list is real pages, each with its
 * address and links to the others, so a crawler gets on every address what a visitor sees. A search or a topic narrows
 * the list in the browser only: its controls are buttons, so no address is offered that the server doesn't build.
 */
const BlogExplorerView = ({ guides, listPage, filters, onChange }: ViewProps) => {
  const language = useLanguage();
  const words = BLOGS_WORDS[language];
  const topics = blogTopics(guides);
  const isNarrowed = Boolean(filters.q || filters.topic);
  const { items, page, pageCount, total, isFiltering } = toBlogPage(guides, isNarrowed ? filters : { ...EMPTY_BLOG_FILTERS, page: listPage });
  const topicLabel = topics.find((topic) => topic.id === filters.topic)?.label;

  const showPage = (number: number) => {
    onChange?.({ ...filters, page: number }, "push");
    document.getElementById(LIST_ID)?.scrollIntoView();
  };

  return (
    <section id={LIST_ID} aria-labelledby="all-guides-h" className="flex flex-col gap-9">
      <h2 id="all-guides-h" className="sr-only">
        {filters.q ? words.searchResults : words.allGuides}
      </h2>
      <div className="flex flex-col gap-4">
        {topics.length > 1 && <BlogTopics topics={topics} current={filters.topic} onChoose={onChange && ((topic) => onChange({ ...filters, topic, page: 1 }, "replace"))} />}
        <p role="status" className="text-sm text-muted">
          {words.status({ total, q: filters.q, topic: topicLabel, page, pageCount })}
        </p>
      </div>
      {total === 0 ? (
        <BlogEmptyState q={filters.q} isFiltering={isFiltering} onClear={() => onChange?.(EMPTY_BLOG_FILTERS, "replace")} />
      ) : (
        <div className="grid gap-5 min-[600px]:grid-cols-2 min-[1000px]:grid-cols-3">
          {items.map((guide, index) => (
            <BlogPostCard key={guide.slug} guide={guide} index={index} pageLanguage={language} readLabel={words.read} />
          ))}
        </div>
      )}
      {isNarrowed ? <BlogPagination page={page} pageCount={pageCount} onChoose={showPage} /> : <BlogPagination page={page} pageCount={pageCount} hrefFor={(number) => blogsPagePath(number, language)} />}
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
