"use client";

import type { ReactNode } from "react";

import { primaryButton } from "@/components/ui/buttonStyles";
import { useLanguage } from "@/lib/i18n/useLanguage";
import { useWords } from "@/lib/i18n/useWords";
import { blogsPagePath } from "@/lib/routes";

import { EMPTY_BLOG_FILTERS, blogTopics, toBlogPage } from "../blogFiltering";
import type { BlogFilters } from "../blogFiltering";
import { BLOGS_WORDS } from "../blogsWords";
import { useBlogFilters } from "../hooks/useBlogFilters";
import type { BlogListItem } from "../types";
import { BlogListCard } from "./BlogListCard";
import { BlogPagination } from "./BlogPagination";

const LIST_ID = "blog-list";
const CHIP = "inline-flex min-h-11 cursor-pointer items-center rounded-full border-[1.5px] border-solid px-4.5 text-[15px] font-semibold";

type ViewProps = {
  guides: readonly BlogListItem[];
  /** The page of the whole list this address is (1 on the Blogs page itself). */
  listPage: number;
  /** The guide shown large above the list ("Start here"): left out of the first page's cards, which it heads. */
  featuredSlug?: string;
  /** The card after the guides ("Can't find it?"), drawn on the server. */
  askCard?: ReactNode;
  filters: BlogFilters;
  onChange?: (next: BlogFilters, history: "push" | "replace") => void;
};

/**
 * The whole list is real pages, each with its address and links to the others, so a crawler gets on every address what a
 * visitor sees. A search or a topic narrows the list in the browser only: its controls are buttons, so no address is
 * offered for something the server doesn't build.
 */
const BlogExplorerView = ({ guides, listPage, featuredSlug, askCard, filters, onChange }: ViewProps) => {
  const language = useLanguage();
  const words = useWords(BLOGS_WORDS);
  const topics = blogTopics(guides);
  const isNarrowed = Boolean(filters.q || filters.topic);
  const { items, page, pageCount, total, isFiltering } = toBlogPage(guides, isNarrowed ? filters : { ...EMPTY_BLOG_FILTERS, page: listPage });
  const cards = !isNarrowed && page === 1 ? items.filter((guide) => guide.slug !== featuredSlug) : items;
  const topicLabel = topics.find((topic) => topic.id === filters.topic)?.label;
  // By name while narrowed down; otherwise the list is newest first.
  const listHeading = filters.q ? words.searchResults : (topicLabel ?? words.latestBlogs);

  const showPage = (number: number) => {
    onChange?.({ ...filters, page: number }, "push");
    document.getElementById(LIST_ID)?.scrollIntoView();
  };

  return (
    <section aria-labelledby="blog-list-h" id={LIST_ID} className="wrap pt-10 pb-11 md:pt-12 md:pb-16">
      <div className="flex flex-wrap items-end justify-between gap-x-5 gap-y-1">
        <h2 id="blog-list-h" className="text-[30px]! md:text-[34px]!">
          {listHeading}
        </h2>
        <p role="status" className="text-[15px] leading-5.75 text-muted">
          {words.status({ total, q: filters.q, topic: topicLabel, page, pageCount })}
        </p>
      </div>
      {topics.length > 1 && (
        <ul aria-label={words.blogTopics} className="mt-5.5 flex flex-wrap gap-2.5">
          {[{ id: null, label: words.allTopics }, ...topics].map(({ id, label }) => {
            const isCurrent = filters.topic === id;
            return (
              <li key={label}>
                <button
                  type="button"
                  aria-pressed={isCurrent}
                  onClick={() => onChange?.({ ...filters, topic: id, page: 1 }, "replace")}
                  className={`${CHIP} ${isCurrent ? "border-charcoal bg-charcoal text-white" : "border-field bg-white text-charcoal hover:border-rhodo hover:text-rhodo"}`}
                >
                  {label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {total === 0 ? (
        <div className="mt-8 flex flex-col items-start gap-3 rounded-lg bg-snow p-6 md:p-8">
          <h3>{words.noneFound}</h3>
          <p>{isFiltering ? words.tryShorter : words.newListed}</p>
          {isFiltering && (
            <button type="button" onClick={() => onChange?.(EMPTY_BLOG_FILTERS, "replace")} className={`${primaryButton} cursor-pointer border-0`}>
              {words.seeAll}
            </button>
          )}
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((guide, index) => (
            <BlogListCard key={guide.slug} guide={guide} pageLanguage={language} isPriority={index === 0 && !featuredSlug} />
          ))}
          {askCard}
        </div>
      )}
      <div className="mt-12 empty:hidden">
        {isNarrowed ? <BlogPagination page={page} pageCount={pageCount} onChoose={showPage} /> : <BlogPagination page={page} pageCount={pageCount} hrefFor={(target) => blogsPagePath(target, language)} />}
      </div>
    </section>
  );
};

type BlogExplorerProps = { guides: readonly BlogListItem[]; listPage: number; featuredSlug?: string; askCard?: ReactNode };

/** The blogs with their pages, and a search and topics that follow the address's query. */
export const BlogExplorer = (props: BlogExplorerProps) => {
  const { filters, go } = useBlogFilters(blogTopics(props.guides).map((topic) => topic.id));
  return <BlogExplorerView {...props} filters={filters} onChange={go} />;
};

/** The pre-rendered version (the query isn't known when the page is built): this page of the whole list. */
export const BlogExplorerStatic = (props: BlogExplorerProps) => <BlogExplorerView {...props} filters={EMPTY_BLOG_FILTERS} />;
