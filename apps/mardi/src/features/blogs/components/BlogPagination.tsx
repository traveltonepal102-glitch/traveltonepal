import Link from "next/link";
import type { ReactNode } from "react";

import { buttonClass } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { pageNumbers } from "../blogFiltering";
import { BLOGS_WORDS } from "../blogsWords";

/** The round page numbers (design: 42px discs, the current one forest), 44px to tap. */
const NUMBER = "inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-solid font-bold no-underline";
const LINK = `${NUMBER} border-rule bg-snow text-night hover:border-forest hover:text-night`;
const CURRENT = `${NUMBER} border-forest bg-forest text-snow hover:text-snow`;
/** "Previous page" and "Next page": small outline pills, 44px to tap. */
const STEP = `${buttonClass("outline", "small")} min-h-11!`;

type BlogPaginationProps = {
  page: number;
  pageCount: number;
  /** A page's own address: the whole list's pages are real pages, so these are links. */
  hrefFor?: (page: number) => string;
  /** Without addresses (a search's or a topic's pages, which exist only in the browser): buttons that call this. */
  onChoose?: (page: number) => void;
};

/**
 * "Previous page", the round page numbers and "Next page": links to the list's pages, or buttons through what a search
 * found. Hidden with a single page. Rendered only inside BlogExplorer (a client component), so it reads its words from the address.
 */
export const BlogPagination = ({ page, pageCount, hrefFor, onChoose }: BlogPaginationProps) => {
  const words = useWords(BLOGS_WORDS);
  if (pageCount <= 1) return null;

  const item = (target: number, children: ReactNode, rel?: "prev" | "next") => {
    const isCurrent = !rel && target === page;
    const shared = { "aria-label": rel ? undefined : words.pageLink(target), "aria-current": isCurrent ? ("page" as const) : undefined, className: rel ? STEP : isCurrent ? CURRENT : LINK };
    if (hrefFor) {
      return (
        <Link href={hrefFor(target)} rel={rel} {...shared}>
          {children}
        </Link>
      );
    }
    return (
      <button type="button" onClick={() => onChoose?.(target)} {...shared}>
        {children}
      </button>
    );
  };

  return (
    <nav aria-label={words.pagesNav} className="mt-9">
      <ul className="flex flex-wrap items-center justify-center gap-1.5">
        {page > 1 && (
          <li className="mr-2">
            {item(
              page - 1,
              <>
                <TrailIcon name="arrow" size={16} className="rotate-180" />
                {words.previousPage}
              </>,
              "prev",
            )}
          </li>
        )}
        {pageNumbers(page, pageCount).map((number, index) =>
          number === "gap" ? (
            <li key={`gap-${index}`} aria-hidden="true" className="px-1 text-muted">
              …
            </li>
          ) : (
            <li key={number}>{item(number, number)}</li>
          ),
        )}
        {page < pageCount && (
          <li className="ml-2">
            {item(
              page + 1,
              <>
                {words.nextPage}
                <TrailIcon name="arrow" size={16} />
              </>,
              "next",
            )}
          </li>
        )}
      </ul>
    </nav>
  );
};
