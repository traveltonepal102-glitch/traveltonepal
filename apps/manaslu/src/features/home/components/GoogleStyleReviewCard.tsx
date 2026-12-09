import { GoogleReviewCard } from "@ttn/ui/google-reviews/GoogleReviewCard";
import { GoogleReviewAvatar } from "@ttn/ui/google-reviews/GoogleReviewAvatar";
import type { GoogleReviewWords } from "@ttn/ui/lib/googleReviewWords";

import { SiteImage } from "@/components/ui/SiteImage";

import type { HomeReview } from "../types";

/**
 * One review in Google's look (admin › Reviews › "Google's look"; shared parts in @ttn/ui/google-reviews): the whole
 * card opens the review on Google. The words are cut after five lines, as on the website's own cards.
 */
export const GoogleStyleReviewCard = ({ review, words }: { review: HomeReview; words: GoogleReviewWords }) => (
  <GoogleReviewCard
    name={review.name}
    url={review.url}
    rating={review.rating}
    when={review.when}
    source={review.source}
    business={review.business}
    words={words}
    avatar={<GoogleReviewAvatar name={review.name} image={review.photo && <SiteImage image={review.photo} sizes="40px" className="object-cover" />} />}
  >
    <blockquote cite={review.url} className="m-0 line-clamp-5 text-sm leading-[1.6]">
      {review.text}
    </blockquote>
  </GoogleReviewCard>
);
