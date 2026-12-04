import Link from "next/link";

import { localWords } from "@/lib/i18n/localWords";

import { SHARED_COMPONENT_WORDS } from "./sharedWords";

type BreadcrumbsProps = {
  items: readonly { label: string; href?: string }[];
  /** On a dark ground (a trek page's hero): light words. */
  isOnDark?: boolean;
};

/** Where the page sits: the last item is the page, and an item with no page of its own is plain text. */
export const Breadcrumbs = async ({ items, isOnDark = false }: BreadcrumbsProps) => {
  const words = await localWords(SHARED_COMPONENT_WORDS);
  return (
    <nav aria-label={words.breadcrumb} className={`text-sm leading-5 ${isOnDark ? "text-on-night-muted" : "text-muted"}`}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">/</span>}
              {item.href ? (
                <Link href={item.href} className={`inline-flex min-h-6 items-center no-underline ${isOnDark ? "text-on-night-muted hover:text-snow" : "text-muted hover:text-rust"}`}>
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className={isLast ? `font-bold ${isOnDark ? "text-snow" : "text-ink"}` : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
