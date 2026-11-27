import { getWhatsAppUrl } from "@ttn/config/contact";

import { RichText } from "@/components/shared/RichText";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";

import type { HomeFaq, HomeTrek } from "../types";

/** One question that opens in place (no JavaScript), its round orange plus turning into a cross. */
const Question = ({ item }: { item: HomeFaq }) => (
  <details className="group rounded-md border border-solid border-line bg-snow px-4.5">
    <summary className="flex min-h-15 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[17px] leading-6 font-bold [&::-webkit-details-marker]:hidden">
      {item.question}
      <span aria-hidden="true" className="inline-flex size-8 flex-none items-center justify-center rounded-full bg-panda text-ink transition-transform group-open:rotate-45 motion-reduce:transition-none">
        <TrailIcon name="plus" size={14} className="stroke-3" />
      </span>
    </summary>
    <RichText doc={item.body} className="flex flex-col gap-2.5 pb-4.5 text-muted sm:pr-11" headingLevel={4} />
  </details>
);

/**
 * "Good to know before you go" (design: Home, questions): the heading and a way to ask on WhatsApp on the left, the
 * trek's questions on the right, under their topic's name when the trek editor has more than one topic.
 */
export const TrekFaq = ({ faq, trekName }: { faq: HomeTrek["faq"]; trekName: string }) => {
  const hasTopics = faq.groups.length > 1;

  return (
    <section aria-labelledby="faq-h" id="faq" className="flex flex-wrap items-start gap-x-16 gap-y-8">
      <div className="flex flex-[1_1_300px] flex-col gap-4 lg:sticky lg:top-28">
        <SectionHeading id="faq-h" eyebrow="Questions" title={faq.heading}>
          <p className="text-muted">Ask us anything on WhatsApp. We answer like a friend would.</p>
        </SectionHeading>
        <a href={getWhatsAppUrl(`Hello! I have a question about the ${trekName}.`)} target="_blank" rel="nofollow noopener" className={`${whatsAppButton} self-start`}>
          <WhatsAppLogo />
          Ask on WhatsApp
        </a>
      </div>
      <div className="flex min-w-0 flex-[2_1_560px] flex-col gap-6">
        {faq.groups.map((group) => (
          <div key={group.title} className="flex flex-col gap-2.5">
            {hasTopics && (
              <h3 className="flex items-center gap-2.5 text-xl">
                <TrailIcon name={group.icon} size={20} className="text-rust" />
                {group.title}
              </h3>
            )}
            {group.items.map((item) => (
              <Question key={item.question} item={item} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};
