"use client";

import Link from "next/link";

import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { useRoutes } from "@/lib/i18n/useLanguage";
import { useWords } from "@/lib/i18n/useWords";

import { BLOGS_WORDS } from "../blogsWords";

type BlogEmptyStateProps = {
  /** What was searched for; "" when a topic alone found nothing. */
  q: string;
  isFiltering: boolean;
  onClear?: () => void;
};

/**
 * Nothing to list (design: Guides, the empty search card): what to try instead, "Clear search" and "Ask us"; with no
 * guides at all, a line saying they come.
 */
export const BlogEmptyState = ({ q, isFiltering, onClear }: BlogEmptyStateProps) => {
  const words = useWords(BLOGS_WORDS);
  const routes = useRoutes();

  return (
    <div role="status" className="card flex flex-col items-start gap-3">
      <p className="font-display text-[22px] leading-[1.3] font-semibold text-ink">{isFiltering ? (q ? words.noMatch(q) : words.noTopic) : words.comingSoon}</p>
      <p className="text-muted">{isFiltering ? words.tryInstead : words.comingSoonText}</p>
      <div className="actions">
        {isFiltering && (
          <button type="button" onClick={onClear} className={outlineButton}>
            {words.showAll}
          </button>
        )}
        <Link href={routes.contact} className={primaryButton}>
          {words.askUs}
        </Link>
      </div>
    </div>
  );
};
