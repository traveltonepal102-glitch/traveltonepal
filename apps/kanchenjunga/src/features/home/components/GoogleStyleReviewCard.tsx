import { GOOGLE_MORE_BUTTON, GoogleReviewCard } from "@ttn/ui/google-reviews/GoogleReviewCard";
import { GoogleReviewAvatar } from "@ttn/ui/google-reviews/GoogleReviewAvatar";
import type { GoogleReviewWords } from "@ttn/ui/lib/googleReviewWords";

import { ClampedText } from "@/components/shared/ClampedText";
import { SiteImage } from "@/components/ui/SiteImage";

import type { HomeReview } from "../types";

/**
 * One review in Google's look as a carousel slide (admin › Reviews › "Google's look"; shared parts in
 * @ttn/ui/google-reviews): the whole card opens the review on Google; "More" sits above that link.
 */
export const GoogleStyleReviewCard = ({ review, words }: { review: HomeReview; words: GoogleReviewWords }) => (
  <GoogleReviewCard
    as="div"
    className="h-full"
    name={review.name}
    url={review.url}
    rating={review.rating}
    when={review.when}
    source={review.source}
    business={review.business}
    words={words}
    avatar={<GoogleReviewAvatar name={review.name} image={review.photo && <SiteImage image={review.photo} sizes="40px" className="object-cover" />} />}
  >
    <ClampedText lines={4} className="text-sm leading-[1.6]" buttonClassName={GOOGLE_MORE_BUTTON}>
      <blockquote cite={review.url} className="m-0 whitespace-pre-line">
        {review.text}
      </blockquote>
    </ClampedText>
  </GoogleReviewCard>
);
