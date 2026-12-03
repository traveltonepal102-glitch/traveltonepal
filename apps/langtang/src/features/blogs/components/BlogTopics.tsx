"use client";

import { useWords } from "@/lib/i18n/useWords";

import { BLOGS_WORDS } from "../blogsWords";

type BlogTopicsProps = {
  topics: readonly { id: string; label: string }[];
  current: string | null;
  onChoose?: (topic: string | null) => void;
};

const CHIP = "inline-flex min-h-11 flex-none cursor-pointer items-center rounded-full border-[1.5px] border-solid px-4.5 font-[inherit] text-[15px] font-bold";

/** The topic filters (design: Blog, "Filter by topic"): buttons, as they narrow the list in the browser only. One row that scrolls sideways on a phone. */
export const BlogTopics = ({ topics, current, onChoose }: BlogTopicsProps) => {
  const words = useWords(BLOGS_WORDS);

  return (
    <div role="group" aria-label={words.filterByTopic} className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
      {[{ id: null, label: words.allTopics }, ...topics].map(({ id, label }) => {
        const isCurrent = current === id;
        return (
          <button
            key={label}
            type="button"
            aria-pressed={isCurrent}
            onClick={() => onChoose?.(id)}
            className={`${CHIP} ${isCurrent ? "border-night bg-night text-snow" : "border-line bg-snow text-ink hover:border-ink"}`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
};
