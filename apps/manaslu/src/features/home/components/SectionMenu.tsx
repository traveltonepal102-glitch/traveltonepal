import { PageSectionLinks } from "@/components/shared/PageSectionLinks";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeSectionKey } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { SectionMenuPrice } from "./SectionMenuPrice";

type SectionMenuProps = {
  sections: readonly HomeSectionKey[];
  /** A section whose first element has another id than its key (the reviews slot opens with the video reviews). */
  ids?: Partial<Record<HomeSectionKey, string>>;
};

/** The menu that stays at the top while the page scrolls: the trek's sections in its own order, the one being read underlined, and the price. */
export const SectionMenu = async ({ sections, ids = {} }: SectionMenuProps) => {
  const words = (await localWords(TREK_PAGE_WORDS)).menu;
  return (
    <section aria-label={words.label} className="sticky top-0 z-20 mt-7 border-y border-solid border-line bg-white/97 backdrop-blur-sm">
      <div className="wrap flex items-center justify-between gap-6">
        <PageSectionLinks links={sections.flatMap((section) => (words.sections[section] ? [{ id: ids[section] ?? section, label: words.sections[section] }] : []))} />
        {/* Below lg the bar at the bottom of the screen (MobileBookingBar) has the price and the way to book. */}
        <div className="hidden flex-none items-center gap-3.5 lg:flex">
          <SectionMenuPrice />
          <a href="#book" className="inline-flex min-h-11 items-center rounded-[10px] bg-forest px-5 text-[15px] font-semibold text-snow no-underline hover:bg-forest-deep hover:text-snow">
            {words.checkDates}
          </a>
        </div>
      </div>
    </section>
  );
};
