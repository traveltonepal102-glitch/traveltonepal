import type { ReactNode } from "react";

import type { HomeCompany, HomeGuide, HomeRating, HomeReview, HomeSectionKey, HomeTrek } from "../types";
import { HomeGuides } from "./HomeGuides";
import { TrekFaq } from "./TrekFaq";
import { TrekFieldGuide } from "./TrekFieldGuide";
import { TrekGuides } from "./TrekGuides";
import { TrekHighlights } from "./TrekHighlights";
import { TrekInclusions } from "./TrekInclusions";
import { TrekItinerary } from "./TrekItinerary";
import { TrekOverview } from "./TrekOverview";
import { TrekPacking } from "./TrekPacking";
import { TrekPriceDates } from "./TrekPriceDates";
import { TrekReviews } from "./TrekReviews";
import { TrekRouteMap } from "./TrekRouteMap";
import { TrekSuitability } from "./TrekSuitability";

type TrekSectionsProps = {
  trek: HomeTrek;
  company: HomeCompany;
  reviews: readonly HomeReview[];
  rating: HomeRating | null;
  /** "Read before you go": the posts this trek picked, just before the questions. */
  guides: readonly HomeGuide[];
};

/** A band of the page: one of the trek's sections, or "Read before you go" ("blog"), which the trek editor doesn't order. */
type BandKey = HomeSectionKey | "blog";

/** The bands with their own ground (design: price and dates on night, the route on white, the guides on fur); the rest are on paper. */
const GROUNDS: Partial<Record<BandKey, string>> = { pricing: "bg-night text-on-night", route_map: "border-y border-solid border-line bg-snow", guides: "bg-fur" };
const PAPER = "bg-paper";
const PADDING = "py-[clamp(56px,8vw,96px)]";

/**
 * A trek's sections in the order set in its editor (design: canvas "Trek Langtang Website", Home), each a band as wide as
 * the page. Paper bands that follow each other share their space: the second starts without its top padding, as the
 * design's highlights do under the overview. "Read before you go" comes just before the questions (the last of the
 * trek's sections, with the booking band after them). A section with nothing to show is left out with its band.
 */
export const TrekSections = ({ trek, company, reviews, rating, guides }: TrekSectionsProps) => {
  // The hero shows the cover and the overview the next photo: the highlights take the photos after those.
  const overviewPhoto = trek.intro.photo ?? trek.photos[1] ?? trek.photos[0];
  const blocks: Partial<Record<BandKey, ReactNode>> = {
    intro: <TrekOverview intro={trek.intro} promises={company.promises} photo={overviewPhoto} />,
    highlights: <TrekHighlights highlights={trek.highlights} photos={trek.photos.filter((photo) => photo !== trek.photos[0] && photo !== overviewPhoto)} />,
    suitability: <TrekSuitability suitability={trek.suitability} />,
    pricing: <TrekPriceDates slug={trek.slug} name={trek.name} days={trek.days} pricing={trek.pricing} months={trek.months} facts={trek.facts} />,
    itinerary: <TrekItinerary itinerary={trek.itinerary} />,
    route_map: trek.routeMap && <TrekRouteMap name={trek.name} routeMap={trek.routeMap} days={trek.itinerary.days} />,
    inclusions: <TrekInclusions inclusions={trek.inclusions} meals={trek.meals} packing={trek.packing} />,
    packing: <TrekPacking packing={trek.packing} />,
    guides: <TrekGuides trekName={trek.name} guides={trek.guides} founder={company.founder} />,
    reviews: reviews.length > 0 && <TrekReviews reviews={reviews} rating={rating} />,
    field_guide: <TrekFieldGuide fieldGuide={trek.fieldGuide} />,
    blog: guides.length > 0 && <HomeGuides guides={guides} />,
    faq: <TrekFaq faq={trek.faq} trekName={trek.name} />,
  };
  // The booking band follows the bands (TrekPageBody); the questions are last of them, "Read before you go" before them.
  const sections = trek.sections.filter((section) => section !== "booking_cta" && section !== "faq");
  const bands: BandKey[] = [...sections, "blog", ...(trek.sections.includes("faq") ? (["faq"] as const) : [])];

  let previous = "";
  return bands
    .filter((section) => blocks[section])
    .map((section) => {
      const ground = GROUNDS[section] ?? PAPER;
      const padding = ground === PAPER && previous === PAPER ? "pb-[clamp(56px,8vw,96px)]" : PADDING;
      previous = ground;
      return (
        <div key={section} className={`${ground} ${padding}`}>
          <div className="wrap">{blocks[section]}</div>
        </div>
      );
    });
};
