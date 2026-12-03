import { Fragment } from "react";
import type { ReactNode } from "react";

import { TrekReviewVideos } from "@/features/review-videos/components/TrekReviewVideos";

import type { ColumnSection, TrekBlock, UsefulTopic } from "../trekPageSections";
import type { HomeCompany, HomeRating, HomeReview, HomeTrek } from "../types";
import { BestMonths } from "./BestMonths";
import { FounderStory } from "./FounderStory";
import { TrekCredentials } from "./TrekCredentials";
import { TrekFaq } from "./TrekFaq";
import { TrekFieldGuide } from "./TrekFieldGuide";
import { TrekGuides } from "./TrekGuides";
import { TrekHighlights } from "./TrekHighlights";
import { TrekInclusions } from "./TrekInclusions";
import { TrekIntro } from "./TrekIntro";
import { TrekItinerary } from "./TrekItinerary";
import { TrekPacking } from "./TrekPacking";
import { TrekRequest } from "./TrekRequest";
import { TrekReviews } from "./TrekReviews";
import { TrekRouteMap } from "./TrekRouteMap";
import { TrekSuitability } from "./TrekSuitability";
import { UsefulInformation } from "./UsefulInformation";

type TrekSectionsProps = {
  /** The column's blocks, in the trek's order (columnBlocks). */
  blocks: readonly TrekBlock[];
  trek: HomeTrek;
  company: HomeCompany;
  reviews: readonly HomeReview[];
  rating: HomeRating | null;
};

/**
 * The trek's sections in the left column (design: V2Home BODY), in the order set in its editor, each block 40px under
 * the one before with its uppercase heading: the overview with the highlights under it, the itinerary, the route map,
 * the cost breakdown, the months, "Useful information" (the first topic open), the guides, the reviews and the FAQ.
 */
export const TrekSections = ({ blocks, trek, company, reviews, rating }: TrekSectionsProps) => {
  const sections: Record<ColumnSection, () => ReactNode> = {
    founder: () => <FounderStory company={company} />,
    itinerary: () => <TrekItinerary name={trek.name} itinerary={trek.itinerary} highPoint={trek.highPoint} />,
    guides: () => <TrekGuides guides={trek.guides} />,
    // The booking card beside the column has the group prices, so this section is when to go.
    pricing: () => trek.months && <BestMonths heading={trek.months.heading} line={trek.months.line} ratings={trek.months.ratings} />,
    inclusions: () => <TrekInclusions inclusions={trek.inclusions} meals={trek.meals} currency={trek.currency} />,
    route_map: () => trek.routeMap && <TrekRouteMap name={trek.name} routeMap={trek.routeMap} />,
    credentials: () => <TrekCredentials />,
    // The trek's video reviews come just above the Google reviews, in their place in the trek's order. `reviews` is
    // empty when the trek hides its Google reviews (TrekPageBody); the videos show whenever the trek has some.
    reviews: () => (
      <>
        <TrekReviewVideos trekSlug={trek.mainSlug} />
        <TrekReviews reviews={reviews} rating={rating} />
      </>
    ),
    booking_form: () => <TrekRequest name={trek.name} days={trek.days} />,
    faq: () => <TrekFaq faq={trek.faq} trekName={trek.name} />,
  };

  const topic = (key: UsefulTopic, isOpen: boolean) =>
    ({
      suitability: <TrekSuitability key={key} suitability={trek.suitability} grade={trek.grade} difficulty={trek.difficulty} isOpen={isOpen} />,
      packing: <TrekPacking key={key} packing={trek.packing} isOpen={isOpen} />,
      field_guide: <TrekFieldGuide key={key} fieldGuide={trek.fieldGuide} isOpen={isOpen} />,
    })[key];

  return blocks.map((block) => {
    if (block.kind === "overview") {
      // Without an introduction the overview is its heading and the highlights.
      return (
        <TrekIntro key="overview" intro={trek.intro}>
          {block.hasHighlights && <TrekHighlights highlights={trek.highlights} />}
        </TrekIntro>
      );
    }
    if (block.kind === "useful") {
      return <UsefulInformation key="useful">{block.topics.map((key, index) => topic(key, index === 0))}</UsefulInformation>;
    }
    return <Fragment key={block.key}>{sections[block.key]()}</Fragment>;
  });
};
