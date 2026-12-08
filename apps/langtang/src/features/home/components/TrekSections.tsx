import { Fragment } from "react";
import type { ReactNode } from "react";

import { toSimilarTreks } from "@ttn/site-data/similarTreks";

import { TrekReviewVideos } from "@/features/review-videos/components/TrekReviewVideos";

import type { HomeCompany, HomeGuide, HomeRating, HomeReview, HomeSectionKey, HomeTrek, HomeTrekCard } from "../types";
import { BestMonths } from "./BestMonths";
import { HomeGuides } from "./HomeGuides";
import { IntroCard } from "./IntroCard";
import { OtherTreks } from "./OtherTreks";
import { QuestionsCard } from "./QuestionsCard";
import { StoryCard } from "./StoryCard";
import { SuitabilityCard } from "./SuitabilityCard";
import { TrekFaq } from "./TrekFaq";
import { TrekGuides } from "./TrekGuides";
import { TrekInclusions } from "./TrekInclusions";
import { TrekItinerary } from "./TrekItinerary";
import { TrekMapCard } from "./TrekMapCard";
import { SECTION_IDS } from "./sectionIds";
import { TrekReviews } from "./TrekReviews";
import { UsefulInfo } from "./UsefulInfo";

export type TrekSectionsProps = {
  trek: HomeTrek;
  company: HomeCompany;
  reviews: readonly HomeReview[];
  rating: HomeRating | null;
  /** "Read before you go": the posts this trek picked, after "Useful info". */
  guides: readonly HomeGuide[];
  /** The website's other treks; "Other treks" shows the ones this trek picked, else all with a page. */
  otherTreks: readonly HomeTrekCard[];
  /** Whether the team card follows, for "Meet the team". */
  hasTeam: boolean;
};

/** The hero gallery shows the first six photos; the guides card and "From the trail" take later ones when the trek has them. */
const laterPhotos = (photos: HomeTrek["photos"], from: number, count: number) => (photos.length > from ? photos.slice(from, from + count) : photos.slice(1, 1 + count));

/**
 * The trek's blocks in the left column (design: Home, the trip-page layout), in the order set in its editor; "Read
 * before you go" follows "Useful info" (or comes before the questions). The booking band is the page's foot, not a block.
 */
export const TrekSections = ({ trek, company, reviews, rating, guides, otherTreks, hasTeam }: TrekSectionsProps) => {
  const blocks: Partial<Record<HomeSectionKey, ReactNode>> = {
    intro: <IntroCard intro={trek.intro} highlights={trek.highlights} />,
    founder: <StoryCard company={company} hasTeam={hasTeam} />,
    consultation: <QuestionsCard trekName={trek.name} />,
    suitability: <SuitabilityCard suitability={trek.suitability} />,
    itinerary: <TrekItinerary trekName={trek.name} itinerary={trek.itinerary} />,
    inclusions: <TrekInclusions inclusions={trek.inclusions} meals={trek.meals} currency={trek.currency} />,
    // The trek's video reviews come just above the Google reviews.
    reviews: (
      <>
        <TrekReviewVideos trekSlug={trek.mainSlug} anchorId={trek.showsGoogleReviews && reviews.length > 0 ? "video-reviews" : SECTION_IDS.reviews} />
        {trek.showsGoogleReviews && <TrekReviews reviews={reviews} rating={rating} />}
      </>
    ),
    guides: <TrekGuides guides={trek.guides} photo={laterPhotos(trek.photos, 6, 1)[0]} />,
    route_map: <TrekMapCard name={trek.name} shortName={trek.shortName} routeMap={trek.routeMap} days={trek.itinerary.days} photos={laterPhotos(trek.photos, 7, 6)} />,
    pricing: trek.months && <BestMonths months={trek.months} season={trek.top.bestSeason} />,
    field_guide: <UsefulInfo fieldGuide={trek.fieldGuide} packing={trek.packing} />,
    faq: <TrekFaq faq={trek.faq} />,
    similar: <OtherTreks treks={toSimilarTreks(otherTreks.filter((other) => other.hasPage), trek.similar.mainSlugs)} heading={trek.similar.heading} intro={trek.similar.intro} />,
  };
  const order = trek.sections.filter((section) => section !== "booking_cta");
  const blogAfter = order.includes("field_guide") ? order.indexOf("field_guide") : order.indexOf("faq") - 1;
  const blog = <HomeGuides key="blog" guides={guides} />;

  return (
    <>
      {order.map((section, index) => (
        <Fragment key={section}>
          {blocks[section]}
          {index === blogAfter && blog}
        </Fragment>
      ))}
      {blogAfter < 0 && blog}
    </>
  );
};
