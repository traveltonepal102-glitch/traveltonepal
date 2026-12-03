import { PageSectionLinks } from "@/components/shared/PageSectionLinks";
import { ScrollRevealBar } from "@/components/shared/ScrollRevealBar";
import { ctaButton } from "@/components/ui/buttonStyles";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeSectionKey } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { SectionMenuPrice } from "./SectionMenuPrice";

type SectionMenuProps = {
  sections: readonly HomeSectionKey[];
  /** Where the reviews' place links to (the Google reviews, else the video reviews), or null to leave it out (reviewsAnchorOf). */
  reviewsAnchor: string | null;
};

/** The menu that appears at the top once the page is scrolled past the top section: the trek's sections in its own order, the one being read underlined in ember, the price and "Choose a date". */
export const SectionMenu = async ({ sections, reviewsAnchor }: SectionMenuProps) => {
  const words = (await localWords(TREK_PAGE_WORDS)).menu;
  const links = sections.flatMap((section) => {
    const label = words.sections[section];
    const id = section === "reviews" ? reviewsAnchor : section;
    return label && id ? [{ id, label }] : [];
  });
  return (
    <ScrollRevealBar>
      <section aria-label={words.label} className="border-b border-solid border-line bg-white/97 shadow-card backdrop-blur-sm">
        <div className="wrap flex items-center justify-between gap-6">
          <PageSectionLinks links={links} />
          {/* Below lg the bar at the bottom of the screen (MobileBookingBar) has the price and the way to book. */}
          <div className="hidden flex-none items-center gap-3.5 lg:flex">
            <SectionMenuPrice />
            <a href="#book" className={`${ctaButton} min-h-11 px-5 text-[15px]`}>
              {words.chooseDate}
            </a>
          </div>
        </div>
      </section>
    </ScrollRevealBar>
  );
};
