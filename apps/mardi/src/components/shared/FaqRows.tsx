import type { RichTextDoc } from "@ttn/ui/lib/richText";

import { RichText } from "@/components/shared/RichText";
import { TrailIcon } from "@/components/ui/TrailIcon";

type FaqRowsProps = { items: readonly { question: string; body: RichTextDoc }[] };

/**
 * Questions as bordered rows that open in place (design: `.acc`): no JavaScript, every answer in the HTML for Google;
 * the first starts open.
 */
export const FaqRows = ({ items }: FaqRowsProps) => (
  <div className="flex flex-col gap-2.5">
    {items.map((item, index) => (
      <details key={item.question} open={index === 0} className="group rounded-[10px] border border-solid border-rule bg-snow px-4.5">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-base leading-[1.45] font-bold text-night [&::-webkit-details-marker]:hidden">
          {item.question}
          <TrailIcon name="chevron" size={20} className="text-label transition-transform group-open:rotate-180 motion-reduce:transition-none" />
        </summary>
        <RichText doc={item.body} className="flex flex-col gap-3 pr-7 pb-4 text-base leading-[1.6] text-text-soft" />
      </details>
    ))}
  </div>
);
