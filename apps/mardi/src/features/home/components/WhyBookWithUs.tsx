import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeCompany } from "../types";
import { PAGE_WORDS } from "../words/pageWords";

/**
 * "Why book with Mardi Trekking" (design: Why us strip), as wide as the page under a hairline: the promises from
 * Pages › About three across, each with its icon in a green box; the heading and the line under it typed there win.
 * Left out while there are none.
 */
export const WhyBookWithUs = async ({ company: { promises, promisesHeading, promisesIntro } }: { company: HomeCompany }) => {
  if (promises.length === 0) return null;

  return (
    <section aria-labelledby="why-book-h" id="why_book" className="scroll-mt-18 border-0 border-t border-solid border-rule py-10">
      <div className="wrap">
        <h2 id="why-book-h" className="section-heading text-center">
          {promisesHeading || (await localWords(PAGE_WORDS)).whyBook}
        </h2>
        {promisesIntro && <p className="mx-auto mt-2 mb-0 text-center text-muted">{promisesIntro}</p>}
        <ul className="m-0 mt-5.5 grid list-none gap-x-7 gap-y-4.5 p-0 sm:grid-cols-2 min-[62.5625rem]:grid-cols-3">
          {promises.map((promise) => (
            <li key={promise.title} className="flex gap-3">
              <span aria-hidden="true" className="icon-box">
                <TrailIcon name={promise.icon} size={20} />
              </span>
              <div className="min-w-0 [--text-measure:none]">
                <h3 className="m-0 text-base leading-[1.4] font-bold">{promise.title}</h3>
                <p className="m-0 text-small text-muted">{promise.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
