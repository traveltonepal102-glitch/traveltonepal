"use client";

import { useActiveSection } from "@/hooks/useActiveSection";
import { useWords } from "@/lib/i18n/useWords";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";
import type { BlogTocLink } from "../types";

/** "On this page" beside the blog (design: `.toc`): a jump to each section on a left hairline, the one being read on tint and in bold. */
export const BlogToc = ({ links }: { links: readonly BlogTocLink[] }) => {
  const { active, jumpTo } = useActiveSection(links.map((link) => link.id));
  const words = useWords(BLOG_ARTICLE_WORDS);

  return (
    <nav aria-labelledby="blog-toc-h" className={`card px-2.5 py-3.5`}>
      <p id="blog-toc-h" className={`eyebrow px-3 pb-2 text-label`}>
        {words.onThisPage}
      </p>
      <ol>
        {links.map((link) => {
          const isActive = link.id === active;
          return (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => jumpTo(link.id)}
                className={`flex min-h-11 items-center border-0 border-l-2 border-solid px-3 py-2 text-[15px] leading-[1.4] no-underline ${isActive ? "border-forest bg-tint font-bold text-night hover:text-night" : "border-rule text-text-soft hover:border-tint-line hover:text-night"}`}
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
