import type { SiteImageSource } from "@ttn/site-data/images";

import { listTeam } from "@/features/about/services/aboutRepository";
import { getTrekReviewVideos } from "@/features/review-videos/services/reviewVideosRepository";

import { BookingProvider } from "./BookingContext";
import { HeroGallery } from "./HeroGallery";
import { PhoneBookingBar } from "./PhoneBookingBar";
import { PlanBand } from "./PlanBand";
import { PriceCard } from "./PriceCard";
import { SectionTabs } from "./SectionTabs";
import { TeamCard } from "./TeamCard";
import { TrekSections } from "./TrekSections";
import type { TrekSectionsProps } from "./TrekSections";
import { TrekTop } from "./TrekTop";

type TrekPageBodyProps = Omit<TrekSectionsProps, "hasTeam"> & {
  /** The H1: Pages › Home's on the home page, the trek's headline on its own page. */
  heading: string;
  /** The gallery's photos, the page's chosen one first. */
  photos: readonly SiteImageSource[];
};

/**
 * A trek at full length, on the home page and on a trek's own page (design: Home, the trip-page layout): the title block
 * and the tabs, then two columns (the gallery, the trek's blocks in its own order and the team on the left; the price
 * card that stays in view on the right), the booking band and the phone's bar.
 */
export const TrekPageBody = async ({ heading, photos, ...sections }: TrekPageBodyProps) => {
  const { trek, company, reviews } = sections;
  // The office team, the founder first (design: "The people behind Trek Langtang").
  const team = (await listTeam()).filter((person) => person.group === "office").toSorted((a, b) => Number(b.name === company.founder?.name) - Number(a.name === company.founder?.name));
  // The tabs' "Reviews" leads to the Google reviews, else to the video reviews in their place.
  const videos = await getTrekReviewVideos(trek.mainSlug);
  const shownSections = trek.sections.filter((section) => section !== "reviews" || (trek.showsGoogleReviews && reviews.length > 0) || videos.length > 0);
  const hasPrices = trek.pricing.prices.length > 0;

  return (
    <BookingProvider prices={trek.pricing.prices} currency={trek.currency}>
      <TrekTop trek={trek} heading={heading} />
      <SectionTabs sections={shownSections} />
      <div className={`wrap flex flex-wrap items-start gap-7 pt-7 ${trek.sections.includes("booking_cta") ? "" : "pb-[clamp(56px,8vw,96px)]"}`}>
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
          <HeroGallery photos={photos} title={trek.name} badges={trek.top.badges} />
          <TrekSections {...sections} hasTeam={team.length > 0} />
          <TeamCard team={team} />
        </div>
        <PriceCard trek={trek} founder={company.founder} />
      </div>
      {trek.sections.includes("booking_cta") && <PlanBand trekName={trek.name} />}
      {hasPrices && <PhoneBookingBar trekSlug={trek.slug} trekName={trek.name} days={trek.days} />}
    </BookingProvider>
  );
};
