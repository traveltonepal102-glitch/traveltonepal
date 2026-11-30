"use client";

import Image from "next/image";

import { useWords } from "@/lib/i18n/useWords";

import { BLOGS_WORDS } from "../blogsWords";

type BlogEmptyStateProps = {
  /** What was searched for; "" when a topic alone found nothing. */
  q: string;
  isFiltering: boolean;
  onClear?: () => void;
};

/** Nothing to list (design: Blog, the empty search): what to try instead and the way back to every guide; with no guides at all, a line saying they come. */
export const BlogEmptyState = ({ q, isFiltering, onClear }: BlogEmptyStateProps) => {
  const words = useWords(BLOGS_WORDS);

  return (
    <div role="status" className="flex flex-wrap items-center gap-5 rounded-lg bg-mist p-7">
      <Image src="/brand/red-panda.png" alt="" width={116} height={128} sizes="64px" className="size-16 flex-none object-contain" />
      <div className="flex flex-[1_1_320px] flex-col gap-1">
        <p className="font-display text-[22px] leading-tight font-bold text-ink">{isFiltering ? (q ? words.noMatch(q) : words.noTopic) : words.comingSoon}</p>
        <p className="text-night">{isFiltering ? words.tryInstead : words.comingSoonText}</p>
      </div>
      {isFiltering && (
        <button
          type="button"
          onClick={onClear}
          className="inline-flex min-h-12 cursor-pointer items-center rounded-md border-[1.5px] border-solid border-night bg-snow px-5 font-[inherit] font-bold text-night hover:bg-sand"
        >
          {words.showAll}
        </button>
      )}
    </div>
  );
};
