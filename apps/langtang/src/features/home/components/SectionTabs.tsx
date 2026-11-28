import Link from "next/link";

import { bookButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { ROUTES } from "@/lib/routes";

import type { HomeSectionKey } from "../types";
import { SECTION_IDS } from "./sectionIds";

/** The tabs (design: the white bar under the title), for the blocks this trek shows. */
const TABS: readonly { section: HomeSectionKey; label: string }[] = [
  { section: "itinerary", label: "Itinerary" },
  { section: "inclusions", label: "Inclusions" },
  { section: "route_map", label: "Trip map" },
  { section: "field_guide", label: "Useful info" },
  { section: "reviews", label: "Reviews" },
  { section: "faq", label: "FAQ" },
];

/**
 * The white bar under the title (design: the tabs), which stays at the top of the screen once scrolled to: a link to
 * each block the page has (it scrolls sideways when they don't fit), and "Book now" to the booking band at the foot of
 * the page, else to the booking page. Links to a block stop below it (`html:has([data-section-tabs])` in globals.css).
 */
export const SectionTabs = ({ sections }: { sections: readonly HomeSectionKey[] }) => {
  const tabs = TABS.filter((tab) => sections.includes(tab.section));
  const bookHref = sections.includes("booking_cta") ? `#${SECTION_IDS.booking_cta}` : ROUTES.book;

  return (
    <div data-section-tabs className="sticky top-0 z-20 mt-5.5 border-0 border-y border-solid border-line bg-snow print:hidden">
      <div className="wrap flex h-14.5 items-center justify-between gap-6">
        <nav aria-label="On this page" className="flex min-w-0 gap-6.5 overflow-x-auto">
          {tabs.map((tab) => (
            <a key={tab.section} href={`#${SECTION_IDS[tab.section]}`} className="py-3.5 text-[13px] leading-none font-bold tracking-[0.08em] whitespace-nowrap text-muted uppercase no-underline hover:text-rust">
              {tab.label}
            </a>
          ))}
        </nav>
        <Link href={bookHref} className={`${bookButton} min-h-10! flex-none gap-3! py-0! pr-2! pl-5! text-sm!`}>
          Book now
          <span aria-hidden="true" className="inline-flex size-6.5 items-center justify-center rounded-full bg-night text-snow">
            <TrailIcon name="arrow" size={14} />
          </span>
        </Link>
      </div>
    </div>
  );
};
