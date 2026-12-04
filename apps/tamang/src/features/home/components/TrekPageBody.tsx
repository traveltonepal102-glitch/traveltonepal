import type { SiteImageSource } from "@ttn/site-data/images";

import { listTeam } from "@/features/about/services/aboutRepository";
import { getTrekReviewVideos } from "@/features/review-videos/services/reviewVideosRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";

import type { HomeTop } from "../types";
import { BookingProvider } from "./BookingContext";
import { PhoneBookingBar } from "./PhoneBookingBar";
import { PlanBand } from "./PlanBand";
import { PriceCard } from "./PriceCard";
import { SectionTabs } from "./SectionTabs";
import { TeamCard } from "./TeamCard";
import { TrailUpdateNote } from "./TrailUpdateNote";
import { TrekGallery } from "./TrekGallery";
import { TrekSections } from "./TrekSections";
import type { TrekSectionsProps } from "./TrekSections";
import { TrekTop } from "./TrekTop";
import { VillageRouteStrip } from "./VillageRouteStrip";

type TrekPageBodyProps = Omit<TrekSectionsProps, "hasTeam"> & {
  /** The hero's words: Pages › Home's on the home page, the trek's own on its page. */
  top: HomeTop;
  /** Every photo of the page, the hero's first. */
  photos: readonly SiteImageSource[];
};

/**
 * A trek at full length, on the home page and on a trek's own page (design: Main): the hero, the village route strip
 * and the tabs, then two columns (the trail update, the trek's blocks in its own order with the gallery after the itinerary, and the team on
 * the left; the price card that stays in view on the right), the booking band and the phone's bar.
 */
export const TrekPageBody = async ({ top, photos, ...sections }: TrekPageBodyProps) => {
  const { trek, company, reviews } = sections;
  // The office team, the founder first.
  const team = (await listTeam()).filter((person) => person.group === "office").toSorted((a, b) => Number(b.name === company.founder?.name) - Number(a.name === company.founder?.name));
  // The tabs' "Reviews" leads to the Google reviews, else to the video reviews in their place.
  const [videos, { phoneDigits }] = await Promise.all([getTrekReviewVideos(trek.mainSlug), getSiteSettings()]);
  const shownSections = trek.sections.filter((section) => section !== "reviews" || (trek.showsGoogleReviews && reviews.length > 0) || videos.length > 0);
  const hasPlanBand = trek.sections.includes("booking_cta");

  return (
    <BookingProvider prices={trek.pricing.prices} currency={trek.currency}>
      <TrekTop trek={trek} top={top} photo={photos[0]} />
      <VillageRouteStrip days={trek.itinerary.days} />
      <SectionTabs sections={shownSections} hasGallery={photos.length > 1} trekName={trek.name} />
      <div className={`wrap flex flex-wrap items-start gap-8 pt-9 ${hasPlanBand ? "pb-9" : "pb-20"}`}>
        <div className="flex min-w-0 flex-[999_1_600px] flex-col gap-7">
          <TrailUpdateNote update={trek.trailUpdate} />
          <TrekSections {...sections} hasTeam={team.length > 0} gallery={<TrekGallery photos={photos} title={trek.name} />} />
          <TeamCard team={team} />
        </div>
        <PriceCard trek={trek} founder={company.founder} />
      </div>
      {hasPlanBand && <PlanBand trekName={trek.name} />}
      <PhoneBookingBar trekName={trek.name} days={trek.days} hasWhatsApp={Boolean(phoneDigits)} />
    </BookingProvider>
  );
};
