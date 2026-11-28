import { RichText } from "@/components/shared/RichText";
import { TrailIcon } from "@/components/ui/TrailIcon";

import type { HomeTrek } from "../types";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";

/**
 * "Frequently asked questions" (design: Home, FAQ): the trek editor's question groups as rows that open in place, each
 * with its count, and the questions with their answers inside (all of them in the page for search engines).
 */
export const TrekFaq = ({ faq }: { faq: HomeTrek["faq"] }) => {
  const count = faq.items.length;
  const groups = faq.groups.length;

  return (
    <section aria-labelledby="faq-h" id={SECTION_IDS.faq} className="card flex flex-col gap-4">
      <TripHeading id="faq-h" eyebrow="FAQ" title={faq.heading}>
        <p className="mt-2 text-[15px] text-muted">
          {count} {count === 1 ? "answer" : "answers"}
          {groups > 1 ? ` in ${groups} groups. Open a group to see its questions.` : "."}
        </p>
      </TripHeading>
      <div className="flex flex-col border-0 border-t border-solid border-line">
        {faq.groups.map((group) => (
          <details key={group.title} className="group border-0 border-b border-solid border-line">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 [&::-webkit-details-marker]:hidden">
              <h3 className="text-base! leading-[1.3]! font-bold! font-body!">
                {group.title} <span className="ml-1.5 text-[13px] font-normal text-muted">{group.items.length} questions</span>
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
