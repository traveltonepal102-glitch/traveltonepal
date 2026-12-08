import type { ReactNode } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";

import type { HomeFaqGroup } from "../types";

type FaqGroupCardProps = {
  group: HomeFaqGroup;
  /** The topic's anchor, linked from the topic list. */
  id: string;
  /** Opens the first question when the page loads (the first topic only). */
  isFirstOpen?: boolean;
  /** Each answer as written in the admin, in the questions' order. */
  answers: readonly ReactNode[];
};

/**
 * One topic of the questions (design: Main, "FAQ"): its icon and title, then each question as a native <details> with a
 * plus that turns into a minus, so it works without JavaScript and every answer is in the page for search engines.
 */
export const FaqGroupCard = ({ group, id, isFirstOpen = false, answers }: FaqGroupCardProps) => (
  <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 rounded-lg border border-solid border-line bg-white px-5.5 pt-4.5 pb-1.5 max-sm:px-4.5 max-sm:pt-4">
    <h3 id={`${id}-h`} className="mb-1.5 flex items-center gap-3 text-lg! leading-6!">
      <span aria-hidden="true" className="inline-flex size-9 flex-none items-center justify-center rounded-brand bg-rhodo-tint text-rhodo">
        <TrailIcon name={group.icon} size={22} />
      </span>
      {group.title}
    </h3>
    {group.items.map((item, index) => (
      <details key={item.question} open={isFirstOpen && index === 0} className="group border-0 border-t border-solid border-line">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-base leading-6 font-bold text-charcoal hover:text-rhodo focus-visible:-outline-offset-3 [&::-webkit-details-marker]:hidden">
          {item.question}
          <span aria-hidden="true" className="relative inline-flex size-7 flex-none items-center justify-center rounded-full bg-rhodo-tint text-rhodo">
            <span className="absolute h-0.5 w-3.5 rounded-full bg-current" />
            <span className="absolute h-3.5 w-0.5 rounded-full bg-current group-open:hidden" />
          </span>
        </summary>
        <div className="flex flex-col gap-2.5 pr-11 pb-4 text-base leading-6.75 text-text max-sm:pr-0">{answers[index]}</div>
      </details>
    ))}
  </section>
);
