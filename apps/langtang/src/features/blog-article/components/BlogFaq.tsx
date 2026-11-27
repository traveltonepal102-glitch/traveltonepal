import type { RichTextDoc } from "@ttn/ui/lib/richText";

import { RichText } from "@/components/shared/RichText";
import { TrailIcon } from "@/components/ui/TrailIcon";

type BlogFaqProps = { items: readonly { question: string; body: RichTextDoc }[] };

/**
 * The guide's questions (design: Article, "Questions people ask"): white cards that open in place, no JavaScript, with
 * the panda-orange plus that turns into a cross. Every answer stays in the HTML for Google (FAQPage in seo.ts).
 */
export const BlogFaq = ({ items }: BlogFaqProps) => (
  <div className="flex flex-col gap-2.5">
    {items.map((item) => (
      <details key={item.question} className="group rounded-md border border-solid border-line bg-snow px-4.5">
        <summary className="flex min-h-14.5 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[17px] leading-snug font-bold text-ink [&::-webkit-details-marker]:hidden">
          {item.question}
          <span aria-hidden="true" className="inline-flex size-7.5 flex-none items-center justify-center rounded-full bg-panda text-ink transition-transform group-open:rotate-45 motion-reduce:transition-none">
            <TrailIcon name="plus" size={14} />
          </span>
        </summary>
        <RichText doc={item.body} className="flex flex-col gap-3 pb-4 text-base leading-[1.6] text-muted" />
      </details>
    ))}
  </div>
);
