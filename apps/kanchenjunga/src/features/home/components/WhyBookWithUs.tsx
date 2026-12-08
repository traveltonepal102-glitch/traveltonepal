import { SectionHeading } from "@/components/shared/SectionHeading";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeCompany } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";

/**
 * The company's promises from Pages › About (design: Main, "why book with us", on the charcoal band): the heading beside
 * its line, then a card per promise with its number beside the title: three across on a computer, a row that scrolls
 * sideways on a phone (focusable, so it scrolls from the keyboard too). Left out while there are none.
 */
export const WhyBookWithUs = async ({ company: { promises, promisesHeading, promisesIntro } }: { company: HomeCompany }) => {
  if (promises.length === 0) return null;
  const words = (await localWords(TREK_PAGE_WORDS)).whyBook;
  const title = promisesHeading || words.title;
  return (
    <section aria-labelledby="why-book-h" id="why_book" className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-3">
        <SectionHeading id="why-book-h" eyebrow={words.eyebrow} title={title} isOnDark />
        {promisesIntro && <p className="m-0 max-w-120 text-base leading-6.5 text-white/80">{promisesIntro}</p>}
      </div>
      <div role="region" aria-label={title} tabIndex={0} className="-mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)] focus-visible:outline-2 focus-visible:outline-white md:mx-0 md:overflow-visible md:px-0">
        <ul className="m-0 grid list-none auto-cols-[78%] grid-flow-col gap-3.5 p-0 max-md:snap-x max-md:snap-mandatory md:grid-flow-row md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {promises.map((promise, index) => (
            <li key={promise.title} className="flex snap-start flex-col rounded-lg border border-solid border-white/12 bg-white/6 p-5">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="inline-flex size-9 flex-none items-center justify-center rounded-brand bg-rhodo text-sm font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[17px]! leading-5.5! text-white!">{promise.title}</h3>
              </div>
              <p className="m-0 mt-3 text-[15px] leading-6 text-on-charcoal-label">{promise.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
