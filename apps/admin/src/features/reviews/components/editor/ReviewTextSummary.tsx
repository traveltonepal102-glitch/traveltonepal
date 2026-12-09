import { Icon } from "@ttn/ui/icon";

import { FormGroup } from "@/components/editor/FormGroup";

import type { Review } from "../../types";
import { ReviewStars } from "../ReviewStars";

type ReviewTextSummaryProps = {
  review: Review;
  /** The website it was added on, where its words and photos are edited. */
  addedOnName: string;
  /** The business it is a review of, e.g. "Trek Langtang Private Limited". */
  businessName: string;
};

/**
 * A review added on another website, read only: its words and photos are edited while working on that website (its
 * photos are in that website's library). Here only where it shows can change.
 */
export const ReviewTextSummary = ({ review, addedOnName, businessName }: ReviewTextSummaryProps) => (
  <FormGroup title="The review, word for word">
    <p className="m-0 flex items-start gap-2 rounded-lg bg-brand-tint px-3 py-2 text-caption text-ink">
      <Icon name="info" size={18} className="mt-px flex-none text-brand" />
      <span>
        Added on <strong>{addedOnName}</strong>. To change its words or photos, switch “Working on” to {addedOnName}. Here you choose where it shows.
      </span>
    </p>
    <div className="flex flex-col gap-2 rounded-lg border border-solid border-border p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-bold text-ink">
          {review.reviewerName}
          {review.reviewerCountry && <span className="font-normal text-muted-foreground"> · {review.reviewerCountry}</span>}
        </span>
        <ReviewStars rating={review.rating} />
      </div>
      {review.title && <span className="font-bold text-ink">“{review.title}”</span>}
      <p className="m-0 line-clamp-6 text-caption whitespace-pre-line">{review.quote}</p>
      <span className="text-xs text-muted-foreground">
        Review of {businessName} ·{" "}
        <a href={review.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand">
          Open the review
        </a>
        {review.photos.length > 0 && ` · ${review.photos.length} photo${review.photos.length === 1 ? "" : "s"}`}
      </span>
    </div>
  </FormGroup>
);
