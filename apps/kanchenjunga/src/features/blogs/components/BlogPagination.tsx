import Link from "next/link";
import type { ReactNode } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { pageNumbers } from "../blogFiltering";
import { BLOGS_WORDS } from "../blogsWords";

/** Design (`pg`): round page numbers, the current one red; Previous and Next as words with an arrow. */
const ITEM = "inline-flex size-11 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-solid font-bold no-underline";
const LINK = `${ITEM} border-line bg-white text-charcoal hover:border-rhodo hover:text-rhodo`;
const CURRENT = `${ITEM} border-rhodo bg-rhodo text-white hover:text-white`;
const STEP = "inline-flex min-h-11 cursor-pointer items-center gap-2 border-0 bg-transparent px-2 font-bold text-rhodo no-underline hover:text-rhodo-deep";

type BlogPaginationProps = {
  page: number;
  pageCount: number;
  /** A page's own address: the whole list's pages are real pages, so these are links. */
  hrefFor?: (page: number) => string;
  /** Without addresses (a search's or a topic's pages, which exist only in the browser): buttons that call this. */
  onChoose?: (page: number) => void;
};

/**
 * Previous, the page numbers and Next: links to the list's pages, or buttons through what a search found. Hidden with a
 * single page. Rendered only inside BlogExplorer (a client component), so it reads its words from the address.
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
    <nav aria-label={words.pagesNav}>
      <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-2 p-0">
        {page > 1 && (
          <li>
            {item(
              page - 1,
              <>
                <TrailIcon name="arrow" size={18} className="rotate-180" />
                {words.previous}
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
          <li>
            {item(
              page + 1,
              <>
                {words.next}
                <TrailIcon name="arrow" size={18} />
              </>,
              "next",
            )}
          </li>
        )}
      </ul>
    </nav>
  );
};
