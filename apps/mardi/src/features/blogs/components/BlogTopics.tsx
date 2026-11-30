import { useWords } from "@/lib/i18n/useWords";

import { BLOGS_WORDS } from "../blogsWords";

type Topic = { id: string | null; label: string };

type BlogTopicsProps = {
  topics: readonly Topic[];
  topic: string | null;
  /** Without it (the page as built), the buttons wait for the page's script. */
  onTopic?: (topic: string | null) => void;
};

/**
 * The topic pills (design: `.pill`): buttons that narrow the list in the browser only, never links. Hidden with a single
 * topic. Rendered only inside BlogExplorer (a client component), so it reads its words from the address.
 */
export const BlogTopics = ({ topics, topic, onTopic }: BlogTopicsProps) => {
  const words = useWords(BLOGS_WORDS);
  if (topics.length < 2) return null;

  return (
    <div role="group" aria-label={words.topics} className="-mx-1 flex min-w-0 gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:thin]">
      {[{ id: null, label: words.allPosts }, ...topics].map(({ id, label }) => (
        <button
          key={label}
          type="button"
          aria-pressed={topic === id}
          onClick={() => onTopic?.(id)}
          className="inline-flex min-h-10 flex-none cursor-pointer items-center rounded-full border border-solid border-line bg-snow px-4 text-sm font-bold whitespace-nowrap text-text hover:border-forest aria-pressed:border-forest aria-pressed:bg-forest aria-pressed:text-snow"
        >
          {label}
        </button>
      ))}
    </div>
  );
};
