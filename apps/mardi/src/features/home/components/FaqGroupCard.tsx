import { RichText } from "@/components/shared/RichText";

import type { HomeFaqGroup } from "../types";
import { Accordion } from "./Accordion";

type FaqGroupCardProps = {
  group: HomeFaqGroup;
  /** The topic's anchor. */
  id: string;
  /** Its title as a small label over its questions (when the trek has more than one topic). */
  hasTitle?: boolean;
  /** Opens the first question when the page loads (the first topic only). */
  isFirstOpen?: boolean;
};

/**
 * One topic of the questions (design: FAQ): its small label, then each question as a bordered accordion whose answer
 * is in the HTML for search engines.
 */
export const FaqGroupCard = ({ group, id, hasTitle = false, isFirstOpen = false }: FaqGroupCardProps) => (
  <div id={id} className="scroll-mt-18">
    {hasTitle && (
      <h3 className="eyebrow mt-4.5">
        {group.title}
      </h3>
    )}
    {group.items.map((item, index) => (
      <Accordion key={item.question} title={item.question} isOpen={isFirstOpen && index === 0}>
        {/* The answer sits under the topic's h3 (or the section's h2 without one), so its own headings are one below. */}
        <RichText doc={item.body} className="flex flex-col gap-2.5 [--text-measure:none]" headingLevel={hasTitle ? 4 : 3} />
      </Accordion>
    ))}
  </div>
);
