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
import { TrekGallery } from "./TrekGallery";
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
  /** The trek's sections as the page shows them (reviewsSlot's shownSections: the reviews band only with something in it). */
  sections: readonly HomeSectionKey[];
  company: HomeCompany;
  /** The Google reviews to show: none when the trek hides them. */
  reviews: readonly HomeReview[];
  rating: HomeRating | null;
  videos: readonly ReviewVideo[];
};

/** A band of the page: a section key, the gallery (after the highlights) or the best months (after the prices, without a route map). */
type Band = HomeSectionKey | "gallery" | "months";

/** Dark bands keep their ground (design: the price band and "Why book with us" on charcoal, the question band red); the light ones alternate. */
const DARK_BANDS: Partial<Record<Band, string>> = {
  pricing: "bg-charcoal text-white",
  why_book: "bg-charcoal text-white",
  consultation: "bg-rhodo",
};
/** As wide as the page, with no room around it (design: the highlights' photo half fills the screen's side). */
const FULL_BLEED: ReadonlySet<Band> = new Set(["highlights"]);
const COMPACT_BANDS: ReadonlySet<Band> = new Set(["consultation"]);

/** Sections with nothing to show render nothing: their band is left out with them (the reviews band by shownSections). */
const isShown = (section: HomeSectionKey, trek: HomeTrek, company: HomeCompany) => {
  if (section === "booking_cta") return false;
  if (section === "route_map") return Boolean(trek.routeMap);
  if (section === "founder") return Boolean(company.storyTeaser);
  if (section === "why_book") return company.promises.length > 0;
  if (section === "pricing") return trek.pricing.prices.length > 0;
  return true;
};

/** Puts `band` right after the first of `after` the page has, else first. */
const insertAfter = (bands: readonly Band[], band: Band, after: readonly Band[]): Band[] => {
  const anchor = after.find((key) => bands.includes(key));
  return anchor ? bands.flatMap((key) => (key === anchor ? [key, band] : [key])) : [band, ...bands];
};

/** The page's bands: the gallery after the highlights (with two photos or more); the best months beside the route map, else after the prices. */
const bandsOf = (sections: readonly HomeSectionKey[], trek: HomeTrek): Band[] => {
  const withGallery = trek.photos.length > 1 ? insertAfter(sections, "gallery", ["highlights", "intro"]) : [...sections];
  return trek.months && !sections.includes("route_map") ? insertAfter(withGallery, "months", ["pricing", "inclusions"]) : withGallery;
};

/** Each band's ground: dark ones keep theirs (a line between two of the same), a light one takes the colour the light band before it didn't. */
const groundsOf = (bands: readonly Band[]): (string | null)[] =>
  bands.reduce<{ grounds: (string | null)[]; previous: string }>(
    ({ grounds, previous }, band) => {
      if (FULL_BLEED.has(band)) return { grounds: [...grounds, null], previous: "dark" };
      const dark = DARK_BANDS[band];
      if (dark) return { grounds: [...grounds, dark === previous ? `${dark} border-t border-white/12` : dark], previous: dark };
      const ground = previous === "bg-white" ? "bg-snow" : "bg-white";
      return { grounds: [...grounds, ground], previous: ground };
    },
    { grounds: [], previous: "bg-snow" },
  ).grounds;

/** Room above and below a band: compact, so the page reads as one story rather than a stack of screens. */
const roomOf = (band: Band) =>
  COMPACT_BANDS.has(band) ? "py-7 max-md:py-6" : band === "pricing" ? "overflow-hidden py-16 max-md:py-11" : "py-15 max-md:py-11";

/**
 * A trek's sections in the order set in its editor, each as a band as wide as the page (design: canvas "Trek
 * Kanchenjunga Website", Home). Light bands alternate white and snow, so two of the same colour never meet; dark ones
 * keep theirs. The route map carries the best months (without a map they follow the prices), and the price band
 * holds the booking card. The trek's video reviews open the reviews band, above the Google reviews.
 */
export const TrekSections = ({ trek, sections, company, reviews, rating, videos }: TrekSectionsProps) => {
  const months = trek.months && <BestMonths heading={trek.months.heading} line={trek.months.line} ratings={trek.months.ratings} />;
  const blocks: Record<Band, ReactNode> = {
    intro: <TrekIntro intro={trek.intro} photo={trek.intro.photo ?? trek.photos[1] ?? trek.photos[0]} />,
    founder: <FounderStory company={company} />,
    consultation: <TrekConsultation name={trek.name} />,
    highlights: <TrekHighlights highlights={trek.highlights} photo={trek.itinerary.days.find((day) => day.isHighPoint)?.photo ?? trek.photos[2] ?? trek.photos[0]} />,
    gallery: <TrekGallery photos={trek.photos} title={trek.name} />,
    suitability: <TrekSuitability suitability={trek.suitability} difficulty={trek.difficulty} />,
    itinerary: <TrekItinerary name={trek.name} itinerary={trek.itinerary} facts={trek.facts} photo={trek.photos[3] ?? trek.photos[0]} />,
    guides: <TrekGuides guides={trek.guides} />,
    pricing: <TrekPrices pricing={trek.pricing} included={trek.inclusions.included} ratings={trek.months?.ratings} trekName={trek.name} days={trek.days} />,
    inclusions: <TrekInclusions inclusions={trek.inclusions} meals={trek.meals} currency={trek.currency} />,
    route_map: trek.routeMap && (
      <div className="flex flex-col gap-12 max-md:gap-10">
        <TrekRouteMap name={trek.name} routeMap={trek.routeMap} days={trek.itinerary.days} />
        {months}
      </div>
    ),
    months,
    why_book: <WhyBookWithUs company={company} />,
    credentials: <TrekCredentials />,
    packing: <TrekPacking packing={trek.packing} />,
    field_guide: <TrekFieldGuide fieldGuide={trek.fieldGuide} />,
    reviews: (
      <div className="flex flex-col gap-10 max-md:gap-8">
        <TrekReviewVideos videos={videos} />
        <TrekReviews reviews={reviews} rating={rating} />
      </div>
    ),
    booking_form: <TrekRequest name={trek.name} days={trek.days} photo={trek.photos[2] ?? trek.photos[0]} />,
    faq: <TrekFaq faq={trek.faq} trekName={trek.name} />,
    // As wide as the page: TrekPageBody shows it after these bands.
    booking_cta: null,
  };

  const bands = bandsOf(
    sections.filter((section) => isShown(section, trek, company)),
    trek,
  );
  const grounds = groundsOf(bands);
  return bands.map((band, index) => {
    const ground = grounds[index];
    if (!ground) return <div key={band}>{blocks[band]}</div>;
    return (
      <div key={band} className={`${ground} ${roomOf(band)}`}>
        <div className="wrap">{blocks[band]}</div>
      </div>
    );
  });
};
