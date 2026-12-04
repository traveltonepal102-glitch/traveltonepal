import { RichText } from "@/components/shared/RichText";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeFaq, HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";
import { CARD_LABEL } from "./tripStyles";

type QuestionProps = { item: HomeFaq; isOpen: boolean; headingLevel: "h3" | "h4" };

/** One question that opens in place (design: Main, an FAQ row with a clay + / –); its answer is in the page either way. */
const Question = ({ item, isOpen, headingLevel: Heading }: QuestionProps) => (
  <details open={isOpen} className="group border-0 border-b border-solid border-line">
    <summary className="flex min-h-15 cursor-pointer list-none items-center justify-between gap-4 py-3 [&::-webkit-details-marker]:hidden">
      <Heading className="text-lg! leading-[1.35]!">{item.question}</Heading>
      <span aria-hidden="true" className="flex-none font-display text-[26px] leading-none font-light text-rust">
        <span className="group-open:hidden">+</span>
        <span className="hidden group-open:inline">–</span>
      </span>
    </summary>
    <div className="pr-10 pb-4.5 text-base text-muted max-sm:pr-0">
      <RichText doc={item.body} className="flex flex-col gap-2" headingLevel={4} />
    </div>
  </details>
);

/**
 * "Questions we hear most" (design: Main, FAQ card): the trek editor's questions as rows that open in place, the first
 * open; with several topics (the editor's FAQ groups) each group's name stands over its questions.
 */
export const TrekFaq = async ({ faq }: { faq: HomeTrek["faq"] }) => {
  const words = (await localWords(SECTION_WORDS)).faq;
  const hasGroups = faq.groups.length > 1;
  const first = faq.items[0];

  return (
    <section aria-labelledby="faq-h" id={SECTION_IDS.faq} className="card flex flex-col gap-4">
      <TripHeading id="faq-h" eyebrow={words.eyebrow} title={faq.heading} />
      {faq.groups.map((group) => (
        <div key={group.title} className="flex flex-col">
          {hasGroups && <h3 className={`${CARD_LABEL} pb-2`}>{group.title}</h3>}
          <div className="border-0 border-t border-solid border-line">
            {group.items.map((item) => (
              <Question key={item.question} item={item} isOpen={item === first} headingLevel={hasGroups ? "h4" : "h3"} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};
