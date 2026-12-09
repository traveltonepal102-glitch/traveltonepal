import type { ReviewStyle } from "@ttn/site-data/reviewSettings";

import { CAROUSEL_ITEM, CardCarousel } from "@/components/shared/CardCarousel";

import type { Review } from "../types";
import { GoogleStyleReviewCard } from "./GoogleStyleReviewCard";
import { SiteReviewCard } from "./SiteReviewCard";

type ReviewCarouselProps = {
  reviews: readonly Review[];
  /** What the row holds, for screen readers, e.g. "Reviews from trekkers". */
  label: string;
  /** The cards' look picked in admin › Reviews: Google's, or the website's own. */
  style: ReviewStyle;
};

/** Reviews in a sideways carousel (swipe on phones, arrows on wider screens). */
export const ReviewCarousel = ({ reviews, label, style }: ReviewCarouselProps) => (
  <CardCarousel label={label} count={reviews.length}>
    {reviews.map((review) => (
      <li key={review.id} className={CAROUSEL_ITEM}>
        {style === "google" ? <GoogleStyleReviewCard review={review} /> : <SiteReviewCard review={review} />}
      </li>
    ))}
  </CardCarousel>
);
