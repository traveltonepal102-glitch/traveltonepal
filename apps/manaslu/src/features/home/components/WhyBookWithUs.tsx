import { SectionHeading } from "@/components/shared/SectionHeading";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeCompany } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";

/** The company's promises from Pages › About. Left out while there are none. */
export const WhyBookWithUs = async ({ company: { promises, promisesHeading, promisesIntro } }: { company: HomeCompany }) => {
  if (promises.length === 0) return null;
  const words = (await localWords(TREK_PAGE_WORDS)).whyBook;
  return (
    <section aria-labelledby="why-book-h" id="why_book" className="flex flex-col gap-5">
      <SectionHeading id="why-book-h" eyebrow={words.eyebrow} title={promisesHeading || words.title}>
        {promisesIntro && <p>{promisesIntro}</p>}
      </SectionHeading>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
        {promises.map((promise) => (
          <li key={promise.title} className="flex items-start gap-3.5 rounded-[14px] border border-solid border-line p-5">
            <span className="inline-flex size-11 flex-none items-center justify-center rounded-[10px] bg-forest-tint text-forest">
              <TrailIcon name="shield" size={22} />
            </span>
            <span className="flex flex-col gap-1">
              <strong className="leading-6 font-semibold text-ink">{promise.title}</strong>
              <span className="text-[15px] leading-5.75">{promise.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};
