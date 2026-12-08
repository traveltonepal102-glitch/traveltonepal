import Link from "next/link";

import { localWords } from "@/lib/i18n/localWords";

import { SHARED_COMPONENT_WORDS } from "./sharedWords";

type BreadcrumbsProps = {
  items: readonly { label: string; href?: string }[];
  /** On a charcoal top (PageTopDark): white links and a light current page. */
  isOnDark?: boolean;
};

/** Where the page sits: the last item is the page, and an item with no page of its own is plain text (design: `crumb`). */
export const Breadcrumbs = async ({ items, isOnDark = false }: BreadcrumbsProps) => {
  const words = await localWords(SHARED_COMPONENT_WORDS);
  const link = isOnDark ? "text-white hover:text-white hover:underline" : "text-rhodo hover:text-rhodo-deep hover:underline";
  return (
    <nav aria-label={words.breadcrumb} className={`text-[15px] leading-5.5 ${isOnDark ? "text-white/85" : "text-muted"}`}>
      <ol className="flex flex-wrap items-center gap-2.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex min-w-0 items-center gap-2.5">
              {index > 0 && (
                <span aria-hidden="true" className="text-on-charcoal-muted">
                  /
                </span>
              )}
              {item.href ? (
                <Link href={item.href} className={`inline-flex min-h-6 items-center font-semibold no-underline ${link}`}>
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className="min-w-0">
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
