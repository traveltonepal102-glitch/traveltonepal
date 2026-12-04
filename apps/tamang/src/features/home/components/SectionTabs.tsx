import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import type { HomeSectionKey } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { GALLERY_ID, SECTION_IDS } from "./sectionIds";

/** The tabs (design: the cream bar under the route strip), for the blocks this trek shows, in this order. */
const TABS: readonly (HomeSectionKey | "gallery")[] = ["intro", "itinerary", "gallery", "route_map", "inclusions", "field_guide", "reviews", "faq"];

const TAB = "py-4.5 font-display text-[13px] leading-none font-semibold tracking-[0.16em] whitespace-nowrap text-muted uppercase no-underline hover:text-rust";

type SectionTabsProps = {
  sections: readonly HomeSectionKey[];
  hasGallery: boolean;
  trekName: string;
};

/**
 * The cream bar under the route strip (design: Main, "Tabs"), which stays at the top of the screen once scrolled to: a
 * link to each block the page has (it scrolls sideways when they don't fit) and, from 800px, where the page sits.
 * Links to a block stop below it (`html:has([data-section-tabs])` in globals.css).
 */
export const SectionTabs = async ({ sections, hasGallery, trekName }: SectionTabsProps) => {
  const language = await currentLanguage();
  const words = TREK_PAGE_WORDS[language].tabs;
  const tabs = TABS.filter((tab) => (tab === "gallery" ? hasGallery : sections.includes(tab)));

  return (
    <div data-section-tabs className="sticky top-0 z-20 border-0 border-b border-solid border-line bg-paper print:hidden">
      <div className="wrap flex items-center justify-between gap-5">
        <nav aria-label={words.label} className="flex min-w-0 gap-7 overflow-x-auto">
          {tabs.map((tab) => (
            <a key={tab} href={`#${tab === "gallery" ? GALLERY_ID : SECTION_IDS[tab]}`} className={TAB}>
              {tab === "gallery" ? words.gallery : words.sections[tab]}
            </a>
          ))}
        </nav>
        <div className="flex-none text-[13px] max-[799px]:hidden">
          <Breadcrumbs items={[{ label: words.home, href: routesOf(language).home }, { label: trekName }]} />
        </div>
      </div>
    </div>
  );
};
