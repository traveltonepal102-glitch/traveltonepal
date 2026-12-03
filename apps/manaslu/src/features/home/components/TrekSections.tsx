import type { ReviewVideo } from "@ttn/site-data/reviewVideos";
import type { ReactNode } from "react";

import { TrekReviewVideos } from "@/features/review-videos/components/TrekReviewVideos";

import type { HomeCompany, HomeRating, HomeReview, HomeSectionKey, HomeTrek } from "../types";
import { BestMonths } from "./BestMonths";
import { FounderStory } from "./FounderStory";
import { TrekConsultation } from "./TrekConsultation";
import { TrekCredentials } from "./TrekCredentials";
import { TrekFaq } from "./TrekFaq";
import { TrekFieldGuide } from "./TrekFieldGuide";
import { TrekGuides } from "./TrekGuides";
import { TrekHighlights } from "./TrekHighlights";
import { TrekInclusions } from "./TrekInclusions";
import { TrekIntro } from "./TrekIntro";
import { TrekItinerary } from "./TrekItinerary";
import { TrekPacking } from "./TrekPacking";
import { TrekPrices } from "./TrekPrices";
import { TrekRequest } from "./TrekRequest";
import { TrekReviews } from "./TrekReviews";
import { TrekRouteMap } from "./TrekRouteMap";
import { TrekSuitability } from "./TrekSuitability";
import { WhyBookWithUs } from "./WhyBookWithUs";

type TrekSectionsProps = {
  trek: HomeTrek;
  /** The trek's sections as the page shows them (reviewsSlot's shownSections). */
  sections: readonly HomeSectionKey[];
  company: HomeCompany;
  /** The Google reviews to show: none when the trek hides them. */
  reviews: readonly HomeReview[];
  rating: HomeRating | null;
  videos: readonly ReviewVideo[];
};

/**
 * A trek's sections in the order set in its editor, each in this website's design. The altitude chart ("elevation"
 * on a trek page) is part of the itinerary here, and the "Other treks" band stands for the similar treks.
 */
export const TrekSections = ({ trek, sections, company, reviews, rating, videos }: TrekSectionsProps) => {
  const blocks: Record<HomeSectionKey, ReactNode> = {
    intro: <TrekIntro intro={trek.intro} />,
    founder: <FounderStory company={company} />,
    consultation: <TrekConsultation name={trek.name} />,
    highlights: <TrekHighlights highlights={trek.highlights} />,
    suitability: <TrekSuitability suitability={trek.suitability} />,
    itinerary: <TrekItinerary name={trek.name} itinerary={trek.itinerary} />,
    guides: <TrekGuides guides={trek.guides} />,
    // The best months follow the prices: both are about when and how much.
    pricing: (
      <>
        {trek.pricing.prices.length > 0 && <TrekPrices pricing={trek.pricing} trekName={trek.name} days={trek.days} />}
        {trek.months && <BestMonths heading={trek.months.heading} line={trek.months.line} ratings={trek.months.ratings} />}
      </>
    ),
    inclusions: <TrekInclusions inclusions={trek.inclusions} meals={trek.meals} currency={trek.currency} />,
    route_map: trek.routeMap && <TrekRouteMap name={trek.name} routeMap={trek.routeMap} />,
    why_book: <WhyBookWithUs company={company} />,
    credentials: <TrekCredentials />,
    packing: <TrekPacking packing={trek.packing} />,
    field_guide: <TrekFieldGuide fieldGuide={trek.fieldGuide} />,
    // The trek's video reviews come just above the Google reviews, each a section of the column.
    reviews: (
      <>
        <TrekReviewVideos videos={videos} />
        <TrekReviews reviews={reviews} rating={rating} />
      </>
    ),
    booking_form: <TrekRequest name={trek.name} days={trek.days} />,
    faq: <TrekFaq faq={trek.faq} />,
    // As wide as the page: TrekPageBody shows it after these columns.
    booking_cta: null,
  };

  return sections.map((section) => <div key={section} className="contents">{blocks[section]}</div>);
};
