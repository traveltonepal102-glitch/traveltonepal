import { RichText } from "@/components/shared/RichText";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";

/**
 * "Frequently asked questions" (design: Home, FAQ): the trek editor's question groups as rows that open in place, each
 * with its count, and the questions with their answers inside (all of them in the page for search engines).
 */
export const TrekFaq = async ({ faq }: { faq: HomeTrek["faq"] }) => {
  const words = (await localWords(SECTION_WORDS)).faq;

  return (
    <section aria-labelledby="faq-h" id={SECTION_IDS.faq} className="card flex flex-col gap-4">
      <TripHeading id="faq-h" eyebrow={words.eyebrow} title={faq.heading}>
        <p className="mt-2 text-[15px] text-muted">{words.count(faq.items.length, faq.groups.length)}</p>
      </TripHeading>
      <div className="flex flex-col border-0 border-t border-solid border-line">
        {faq.groups.map((group) => (
          <details key={group.title} className="group border-0 border-b border-solid border-line">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 [&::-webkit-details-marker]:hidden">
              <h3 className="text-base! leading-[1.3]! font-bold! font-body!">
                {group.title} <span className="ml-1.5 text-[13px] font-normal text-muted">{words.questions(group.items.length)}</span>
              </h3>
              <TrailIcon name="plus" size={18} className="flex-none transition-transform group-open:rotate-45 motion-reduce:transition-none" />
            </summary>
            <dl className="m-0 mb-4 flex flex-col gap-3">
              {group.items.map((item) => (
                <div key={item.question}>
                  <dt className="text-[15px] leading-[1.4] font-bold">{item.question}</dt>
                  <dd className="m-0 mt-1 text-sm text-muted">
                    <RichText doc={item.body} className="flex flex-col gap-2" headingLevel={4} />
                  </dd>
                </div>
              ))}
            </dl>
          </details>
        ))}
      </div>
    </section>
  );
};
