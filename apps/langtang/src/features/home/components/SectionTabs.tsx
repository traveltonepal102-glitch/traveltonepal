import Link from "next/link";

import { bookButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import type { HomeSectionKey } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { SECTION_IDS } from "./sectionIds";

/** The tabs (design: the white bar under the title), for the blocks this trek shows, in this order. */
const TABS: readonly HomeSectionKey[] = ["itinerary", "inclusions", "route_map", "field_guide", "reviews", "faq"];

/**
 * The white bar under the title (design: the tabs), which stays at the top of the screen once scrolled to: a link to
 * each block the page has (it scrolls sideways when they don't fit), and "Book now" to the booking band at the foot of
 * the page, else to the booking page. Links to a block stop below it (`html:has([data-section-tabs])` in globals.css).
 */
export const SectionTabs = async ({ sections }: { sections: readonly HomeSectionKey[] }) => {
  const language = await currentLanguage();
  const words = TREK_PAGE_WORDS[language].tabs;
  const tabs = TABS.filter((tab) => sections.includes(tab));
  const bookHref = sections.includes("booking_cta") ? `#${SECTION_IDS.booking_cta}` : routesOf(language).book;

  return (
    <div data-section-tabs className="sticky top-0 z-20 mt-5.5 border-0 border-y border-solid border-line bg-snow print:hidden">
      <div className="wrap flex h-14.5 items-center justify-between gap-6">
        <nav aria-label={words.label} className="flex min-w-0 gap-6.5 overflow-x-auto">
          {tabs.map((tab) => (
            <a key={tab} href={`#${SECTION_IDS[tab]}`} className="py-3.5 text-[13px] leading-none font-bold tracking-[0.08em] whitespace-nowrap text-muted uppercase no-underline hover:text-rust">
              {words.sections[tab]}
            </a>
          ))}
        </nav>
        <Link href={bookHref} className={`${bookButton} min-h-10! flex-none gap-3! py-0! pr-2! pl-5! text-sm!`}>
          {words.bookNow}
          <span aria-hidden="true" className="inline-flex size-6.5 items-center justify-center rounded-full bg-night text-snow">
            <TrailIcon name="arrow" size={14} />
          </span>
        </Link>
      </div>
    </div>
  );
};
