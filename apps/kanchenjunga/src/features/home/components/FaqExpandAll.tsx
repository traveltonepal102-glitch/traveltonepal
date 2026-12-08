"use client";

import { useEffect, useState } from "react";

import { useWords } from "@/lib/i18n/useWords";

import { SMALL_PART_WORDS } from "../words/clientWords";

const questionsIn = (rootId: string) => [...(document.getElementById(rootId)?.querySelectorAll("details") ?? [])];

/**
 * "Expand all" for every question of the FAQ (design: beside its heading). The questions are native <details>; it opens or
 * closes them all and follows what the visitor opens one by one.
 */
export const FaqExpandAll = ({ rootId }: { rootId: string }) => {
  const words = useWords(SMALL_PART_WORDS).faq;
  const [isAllOpen, setIsAllOpen] = useState(false);

  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return;
    const sync = () => setIsAllOpen(questionsIn(rootId).every((question) => question.open));
    // "toggle" doesn't bubble: listen while it passes down to the <details>.
    root.addEventListener("toggle", sync, true);
    sync();
    return () => root.removeEventListener("toggle", sync, true);
  }, [rootId]);

  const toggleAll = () => {
    for (const question of questionsIn(rootId)) question.open = !isAllOpen;
  };

  return (
    <button
      type="button"
      onClick={toggleAll}
      aria-controls={rootId}
      className="inline-flex min-h-12 flex-none cursor-pointer items-center justify-center rounded-brand border-[1.5px] border-solid border-charcoal bg-transparent px-6 font-[inherit] text-base font-semibold text-charcoal hover:border-rhodo hover:text-rhodo"
    >
      {isAllOpen ? words.collapseAll : words.expandAll}
    </button>
  );
};
