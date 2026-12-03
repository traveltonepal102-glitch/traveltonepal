import type { TrekPageSection } from "@ttn/config/trekPageSections";
import type { ReviewVideo } from "@ttn/site-data/reviewVideos";
import type { ReactNode } from "react";

import { NewsletterBand } from "@/features/newsletter/components/NewsletterBand";
import { TrekReviewVideos } from "@/features/review-videos/components/TrekReviewVideos";
import type { RatingSummary, Review } from "@/features/reviews/types";

import { isTrekSectionHidden, reviewSlotAnchors } from "../sections";
import type { SharedSection, TrekDetail } from "../types";
import { DirectConsultationCard } from "./DirectConsultationCard";
import { TrekElevation } from "./elevation/TrekElevation";
import { TrekFaq } from "./faq/TrekFaq";
import { FounderStoryCard } from "./FounderStoryCard";
import { TrekGuides } from "./guides/TrekGuides";
import { TrekItinerary } from "./itinerary/TrekItinerary";
import { TrekPricing } from "./pricing/TrekPricing";
import { TrekRouteRegions } from "./regions/TrekRouteRegions";
import { BookingCallout } from "./request/BookingCallout";
import { TrekRequestSection } from "./request/TrekRequestSection";
import { TrekRouteMap } from "./route/TrekRouteMap";
import { SimilarTreks } from "./SimilarTreks";
import { TrekCredentials } from "./TrekCredentials";
import { TrekFieldGuide } from "./TrekFieldGuide";
import { TrekHighlights } from "./TrekHighlights";
import { TrekInclusions } from "./TrekInclusions";
import { TrekIntroduction } from "./TrekIntroduction";
import { TrekOverview } from "./TrekOverview";
import { TrekPacking } from "./TrekPacking";
import { TrekReviews } from "./TrekReviews";
import { TrekSuitability } from "./TrekSuitability";
import { WhyBookWithUs } from "./WhyBookWithUs";

type SectionBlocksOptions = {
  trek: TrekDetail;
  /** This trek's published written reviews (empty when the trek hides its shared reviews section, or none). */
  reviews: readonly Review[];
  rating: RatingSummary | null;
  /** This trek's video reviews, shown in the reviews' slot even when the trek hides the written reviews. */
  videos: readonly ReviewVideo[];
};

/** Every section of the trek page with a heading, by key, so the page can show them in the trek's order. */
export const trekSectionBlocks = ({ trek, reviews, rating, videos }: SectionBlocksOptions): Record<TrekPageSection, ReactNode> => {
  const shows = (section: SharedSection) => !trek.hiddenSections.includes(section);
  const reviewAnchors = reviewSlotAnchors({ hasVideos: videos.length > 0 });
  const requestProps = { name: trek.name, days: trek.days, groupPrices: trek.groupPrices };

  return {
    intro: <TrekIntroduction heading={trek.headings.intro} body={trek.intro} />,
    overview: <TrekOverview trek={trek} />,
    founder: shows("founder") && <FounderStoryCard />,
    consultation: shows("consultation") && <DirectConsultationCard trekName={trek.name} />,
    highlights: <TrekHighlights heading={trek.highlightsHeading} highlights={trek.highlights} />,
    suitability: <TrekSuitability trek={trek} />,
    regions: <TrekRouteRegions heading={trek.headings.regions} routeStops={trek.routeStops} monthRatings={trek.monthRatings} />,
    itinerary: <TrekItinerary trek={trek} />,
    guides: <TrekGuides heading={trek.headings.guides} guides={trek.guides} />,
    inclusions: <TrekInclusions heading={trek.headings.inclusions} inclusions={trek.inclusions} meals={trek.meals} hiddenSections={trek.hiddenSections} />,
    elevation: <TrekElevation heading={trek.headings.elevation} itinerary={trek.itinerary} trailhead={trek.trailhead} />,
    route_map: <TrekRouteMap heading={trek.headings.routeMap} name={trek.name} routeMap={trek.routeMap} itinerary={trek.itinerary} />,
    why_book: shows("why_book") && <WhyBookWithUs />,
    pricing: !isTrekSectionHidden("pricing") && <TrekPricing heading={trek.headings.pricing} intro={trek.pricingIntro} name={trek.name} days={trek.days} route={trek.route} groupPrices={trek.groupPrices} />,
    credentials: shows("credentials") && <TrekCredentials />,
    // The reviews' slot: the video reviews whenever the trek has some, then the written reviews unless hidden.
    reviews: (
      <>
        {videos.length > 0 && <TrekReviewVideos videos={videos} id={reviewAnchors.videos} />}
        {reviews.length > 0 && <TrekReviews reviews={reviews} rating={rating} id={reviewAnchors.written} />}
      </>
    ),
    booking_form: shows("booking_form") && <TrekRequestSection {...requestProps} />,
    packing: <TrekPacking heading={trek.headings.packing} packing={trek.packing} />,
    field_guide: <TrekFieldGuide fieldGuide={trek.fieldGuide} />,
    faq: <TrekFaq heading={trek.headings.faq} faqs={trek.faqs} />,
    booking_cta: shows("booking_cta") && <BookingCallout {...requestProps} shortName={trek.shortName} />,
    similar: <SimilarTreks heading={trek.headings.similar} intro={trek.similarIntro} treks={trek.similarTreks} />,
    newsletter: shows("newsletter") && <NewsletterBand />,
  };
};
