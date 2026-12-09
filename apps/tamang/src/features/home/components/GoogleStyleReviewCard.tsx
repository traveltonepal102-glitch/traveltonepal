import { ABOVE_REVIEW_LINK, GOOGLE_MORE_BUTTON, GoogleReviewCard } from "@ttn/ui/google-reviews/GoogleReviewCard";
import { GoogleReviewAvatar } from "@ttn/ui/google-reviews/GoogleReviewAvatar";
import type { GoogleReviewWords } from "@ttn/ui/lib/googleReviewWords";

import { ClampedText } from "@/components/shared/ClampedText";
import { SiteImage } from "@/components/ui/SiteImage";

import type { HomeReview } from "../types";
import { ReviewPhotos } from "./ReviewPhotos";

/**
 * One review in Google's look (admin › Reviews › "Google's look"; shared parts in @ttn/ui/google-reviews): the whole
 * card opens the review on Google; "More" and the photos (each opening the photo viewer) sit above that link.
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
    photos={
      review.photos.length > 0 && (
        <div className={`${ABOVE_REVIEW_LINK} overflow-hidden rounded-md`}>
          <ReviewPhotos photos={review.photos} reviewerName={review.name} />
        </div>
      )
    }
  >
    <ClampedText lines={4} className="text-sm leading-[1.6]" buttonClassName={GOOGLE_MORE_BUTTON}>
      <blockquote cite={review.url} className="m-0">
        {review.text}
      </blockquote>
    </ClampedText>
  </GoogleReviewCard>
);
