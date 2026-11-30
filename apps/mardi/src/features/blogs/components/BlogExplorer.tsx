"use client";

import type { ReactNode } from "react";

import { primaryButton } from "@/components/ui/buttonStyles";
import { useLanguage } from "@/lib/i18n/useLanguage";
import { useWords } from "@/lib/i18n/useWords";
import { blogsPagePath } from "@/lib/routes";

import { EMPTY_BLOG_FILTERS, blogTopics, splitFeaturedBlog, toBlogPage } from "../blogFiltering";
import type { BlogFilters } from "../blogFiltering";
import { BLOGS_WORDS } from "../blogsWords";
import { useBlogFilters } from "../hooks/useBlogFilters";
import type { BlogListPost, FeaturedBlogPeople } from "../types";
import { BlogPagination } from "./BlogPagination";
import { BlogPostCard } from "./BlogPostCard";
import { BlogSearchBox } from "./BlogSearchBox";
import { BlogTopics } from "./BlogTopics";
import { FeaturedBlogCard } from "./FeaturedBlogCard";

const LIST_ID = "blog-list";

type ExplorerProps = {
  guides: readonly BlogListPost[];
  featuredSlug?: string | null;
  featuredPeople?: FeaturedBlogPeople;
  /** The page of the whole list this address is (1 on the Blogs page itself). */
  listPage: number;
  /** "Planning a trek?" (a server component, as an `li`): the grid's last cell. */
  planCard: ReactNode;
};

type ViewProps = ExplorerProps & { filters: BlogFilters; onChange?: (next: BlogFilters, history: "push" | "replace") => void };

/**
 * The whole list is real pages, each with its address and links to the others, so a crawler gets on every address what a
 * visitor sees; the "Start here" blog sits large above the first. A search or a topic narrows every blog in the browser
 * only: its controls are buttons, so no address is offered for something the server doesn't build.
 */
const BlogExplorerView = ({ guides, featuredSlug, featuredPeople, listPage, planCard, filters, onChange }: ViewProps) => {
  const language = useLanguage();
  const words = useWords(BLOGS_WORDS);
  const topics = blogTopics(guides);
  const isNarrowed = Boolean(filters.q || filters.topic);
  const { featured, listed } = splitFeaturedBlog(guides, featuredSlug);
  const { items, page, pageCount, total } = isNarrowed ? toBlogPage(guides, filters) : toBlogPage(listed, { ...EMPTY_BLOG_FILTERS, page: listPage });
  const shownFeatured = !isNarrowed && page === 1 ? featured : undefined;
  const topicLabel = topics.find((topic) => topic.id === filters.topic)?.label;
  const listHeading = filters.q ? words.searchResults : (topicLabel ?? words.latestPosts);

  const showPage = (number: number) => {
    onChange?.({ ...filters, page: number }, "push");
    document.getElementById(LIST_ID)?.scrollIntoView();
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <div className="w-full max-w-90 flex-[1_1_260px]">
          <BlogSearchBox action={blogsPagePath(1, language)} value={filters.q} onSearch={onChange && ((q) => onChange({ ...filters, q: q.trim(), page: 1 }, "replace"))} />
        </div>
        <BlogTopics topics={topics} topic={filters.topic} onTopic={onChange && ((topic) => onChange({ ...filters, topic, page: 1 }, "replace"))} />
      </div>
      {shownFeatured && <FeaturedBlogCard post={shownFeatured} pageLanguage={language} people={featuredPeople} />}
      {/* With a single blog, the "Start here" card is the whole list. */}
      {(isNarrowed || total > 0 || !shownFeatured) && (
        <section aria-labelledby="blog-list-h" id={LIST_ID} className="mt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 id="blog-list-h" className="section-heading">
              {listHeading}
            </h2>
            <p role="status" className="text-small text-muted">
              {words.status({ total, q: filters.q, topic: topicLabel, page, pageCount, isNarrowed })}
            </p>
          </div>
          {total === 0 ? (
            <div className="mt-4 flex flex-col items-start gap-3 rounded-xl border border-solid border-rule bg-shade p-6">
              <h3 className="text-xl">{words.noneFound}</h3>
              <p className="text-muted">{isNarrowed ? words.tryShorter : words.newListed}</p>
              {isNarrowed && (
                <button type="button" onClick={() => onChange?.(EMPTY_BLOG_FILTERS, "replace")} className={primaryButton}>
                  {words.seeAll}
                </button>
              )}
            </div>
          ) : (
            <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((post, index) => (
                <li key={post.mainSlug}>
                  <BlogPostCard post={post} pageLanguage={language} isPriority={!shownFeatured && index === 0} />
                </li>
              ))}
              {planCard}
            </ul>
          )}
          {isNarrowed ? <BlogPagination page={page} pageCount={pageCount} onChoose={showPage} /> : <BlogPagination page={page} pageCount={pageCount} hrefFor={(number) => blogsPagePath(number, language)} />}
        </section>
      )}
    </>
  );
};

/** The blogs with their pages, and a search and topics that follow the address's query. */
export const BlogExplorer = (props: ExplorerProps) => {
  const { filters, go } = useBlogFilters(blogTopics(props.guides).map((topic) => topic.id));
  return <BlogExplorerView {...props} filters={filters} onChange={go} />;
};

/** The pre-rendered version (the query isn't known when the page is built): this page of the whole list. */
export const BlogExplorerStatic = (props: ExplorerProps) => <BlogExplorerView {...props} filters={EMPTY_BLOG_FILTERS} />;
