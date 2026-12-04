import type { RichTextDoc } from "@ttn/ui/lib/richText";

import { RichText } from "@/components/shared/RichText";

type BlogFaqProps = { items: readonly { question: string; body: RichTextDoc }[] };

/**
 * The guide's questions (design: Article, "Quick questions"): rows between hairlines that open in place, no JavaScript,
 * with the clay plus that turns into a dash. Every answer stays in the HTML for Google (FAQPage in seo.ts).
 */
export const BlogFaq = ({ items }: BlogFaqProps) => (
  <div className="border-0 border-t border-solid border-line">
    {items.map((item) => (
      <details key={item.question} className="group border-0 border-b border-solid border-line">
        <summary className="flex min-h-14.5 cursor-pointer list-none items-center justify-between gap-4 py-3 font-display text-lg leading-[1.35] font-semibold text-ink [&::-webkit-details-marker]:hidden">
          {item.question}
          <span aria-hidden="true" className="flex-none font-display text-[26px] leading-none font-light text-rust">
            <span className="group-open:hidden">+</span>
            <span className="hidden group-open:inline">–</span>
          </span>
        </summary>
        <RichText doc={item.body} className="flex flex-col gap-3 pr-10 pb-4 text-muted" />
      </details>
    ))}
  </div>
);
