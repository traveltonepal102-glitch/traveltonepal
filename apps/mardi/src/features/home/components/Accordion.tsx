import type { ReactNode } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";

type AccordionProps = {
  title: string;
  /** A topic of "Useful information" is an h3 (it heads its own text); a question of the FAQ is plain words. */
  isHeading?: boolean;
  isOpen?: boolean;
  /** For a jump from the section menu. */
  id?: string;
  children: ReactNode;
};

/**
 * One bordered accordion (design: `.acc`): a native <details>, so it opens without JavaScript and its text is in the
 * HTML for search engines even while closed.
 */
export const Accordion = ({ title, isHeading = false, isOpen = false, id, children }: AccordionProps) => (
  <details id={id} open={isOpen} className="group mt-2.5 scroll-mt-18 rounded-[10px] border border-solid border-rule bg-snow px-4.5">
    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3.75 text-base leading-[1.4] font-bold text-night focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
      {isHeading ? <h3 className="m-0 text-base leading-[1.4] font-bold">{title}</h3> : title}
      <TrailIcon name="chevron" size={20} className="text-label transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" />
    </summary>
    <div className="pr-7 pb-4 text-base text-text-soft max-[640px]:pr-0">{children}</div>
  </details>
);
