import type { RichTextDoc } from "@ttn/ui/lib/richText";

import { TrailIcon } from "@/components/ui/TrailIcon";

import { RichText } from "./RichText";

/**
 * Questions that open in place (no JavaScript); the first starts open. Design (`faqq`): rows between hairlines, the
 * question in bold, a round chevron that turns red and points up while its answer shows.
 */
export const FaqList = ({ items }: { items: readonly { question: string; body: RichTextDoc }[] }) => (
  <div className="border-0 border-b border-solid border-line">
    {items.map((item, index) => (
      <details key={item.question} open={index === 0} className="group border-0 border-t border-solid border-line">
        <summary className="flex min-h-15 cursor-pointer list-none items-center gap-4 py-4.5 text-lg leading-[1.4] font-bold text-charcoal hover:text-rhodo [&::-webkit-details-marker]:hidden">
          <span className="flex-1">{item.question}</span>
          <span
            aria-hidden="true"
            className="inline-flex size-10 flex-none items-center justify-center rounded-full border-[1.5px] border-solid border-line bg-white text-charcoal transition-transform group-open:rotate-180 group-open:border-rhodo group-open:bg-rhodo group-open:text-white motion-reduce:transition-none"
          >
            <TrailIcon name="chevron" size={16} />
          </span>
        </summary>
        <RichText doc={item.body} className="flex flex-col gap-3.5 pr-14 pb-5 text-[17px] leading-[1.7] max-sm:pr-0" />
      </details>
    ))}
  </div>
);
