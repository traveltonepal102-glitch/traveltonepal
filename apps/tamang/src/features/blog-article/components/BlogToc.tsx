"use client";

import { useActiveSection } from "@/hooks/useActiveSection";
import { useWords } from "@/lib/i18n/useWords";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";
import type { BlogTocLink } from "../types";

/** "In this guide" beside the article (design: Article, the white card at the top of the rail): jumps to each section and marks the one being read. */
export const BlogToc = ({ links }: { links: readonly BlogTocLink[] }) => {
  const { active, jumpTo } = useActiveSection(links.map((link) => link.id));
  const words = useWords(BLOG_ARTICLE_WORDS);

  return (
    <nav aria-labelledby="blog-toc-h" className="flex flex-col gap-0.5 rounded-md border border-solid border-line bg-snow px-5 py-4.5">
      <h2 id="blog-toc-h" className="eyebrow pb-2 text-xs text-muted">
        {words.inThisGuide}
      </h2>
      <ol className="m-0 list-none p-0">
        {links.map((link) => {
          const isActive = link.id === active;
          return (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => jumpTo(link.id)}
                className={`flex min-h-10.5 items-center rounded-sm px-3 text-[15px] leading-5 no-underline hover:text-rust ${isActive ? "bg-tint font-bold text-mahogany shadow-[inset_2px_0_0_var(--color-rust)]" : "font-medium text-ink"}`}
              >
                {link.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
