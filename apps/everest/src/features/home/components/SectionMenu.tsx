import { PageSectionLinks } from "@/components/shared/PageSectionLinks";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeSectionKey } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { BookingWhatsAppButton } from "./BookingWhatsAppButton";
import { SectionMenuPrice } from "./SectionMenuPrice";

type SectionMenuProps = {
  sections: readonly HomeSectionKey[];
  /** Where the reviews' place links to (the Google reviews, else the video reviews), or null to leave it out (reviewsAnchorOf). */
  reviewsAnchor: string | null;
  trekName: string;
  days: number;
};

/**
 * The menu that stays at the top while the page scrolls (design: the chapter pills): the trek's sections in its own
 * order, the one being read marked, then the live price and "Per WhatsApp buchen" with the group and day chosen.
 */
export const SectionMenu = async ({ sections, reviewsAnchor, trekName, days }: SectionMenuProps) => {
  const { label, sections: labels } = (await localWords(TREK_PAGE_WORDS)).menu;
  const links = sections.flatMap((section) => {
    const id = section === "reviews" ? reviewsAnchor : section;
    return labels[section] && id ? [{ id, label: labels[section] }] : [];
  });
  return (
    <section aria-label={label} className="sticky top-0 z-20 border-0 border-b border-solid border-line bg-mist/95 backdrop-blur-sm">
      <div className="wrap flex items-center justify-between gap-5">
        <PageSectionLinks links={links} />
        {/* Below lg the bar at the bottom of the screen (MobileBookingBar) has the price and the way to book. */}
        <div className="hidden flex-none items-center gap-3.5 border-0 border-l border-solid border-line pl-5 lg:flex">
          <SectionMenuPrice className="text-right" />
          <BookingWhatsAppButton trekName={trekName} days={days} className="min-h-11 px-4.5 text-[15px]" />
        </div>
      </div>
    </section>
  );
};
