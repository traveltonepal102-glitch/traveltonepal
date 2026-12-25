import { Icon } from "@ttn/ui/icon";
import { cn } from "@ttn/ui/lib/utils";

import { Link } from "@/components/ui/Link";
import { formatCalendarDate } from "@/utils/formatDateTime";

import { reviewPath } from "../../constants";
import type { Review } from "../../types";
import { ReviewStars } from "../ReviewStars";

type ReviewListCardProps = {
  review: Review;
  /** The trek's name on this website, "About the company", or "Not on this website". */
  topic: string;
  /** The business it is a review of, e.g. "Trek Langtang Private Limited". */
  businessName: string;
  /** Whether the website being worked on shows it. */
  isShownHere: boolean;
  /** The website it was added on, when that is another one (its words are edited there). */
  addedOnName: string | null;
  isOpen: boolean;
};

/** One review in the list: stars, text, who wrote it, whether this website shows it and on how many websites it is. Opens the edit panel. */
export const ReviewListCard = ({ review, topic, businessName, isShownHere, addedOnName, isOpen }: ReviewListCardProps) => {
  const count = review.websites.length;
  return (
    <Link
      href={reviewPath(review.id)}
      scroll={false}
      aria-current={isOpen ? "true" : undefined}
      className={cn(
        "flex h-full flex-col gap-2.5 rounded-lg border border-solid bg-surface p-4 text-text no-underline hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        isOpen ? "border-brand ring-3 ring-brand/15" : "border-border",
        !isShownHere && "bg-page",
      )}
    >
      <span className="flex items-center justify-between gap-2">
        <ReviewStars rating={review.rating} />
        <span
          className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold", isShownHere ? "bg-green-tint text-whatsapp" : "bg-muted text-muted-foreground")}
        >
          <Icon name={isShownHere ? "visibility" : "visibility_off"} size={14} />
          {isShownHere ? "On this website" : "Not here"}
        </span>
      </span>
      {review.title && <span className="font-bold text-ink">“{review.title}”</span>}
      <span className="line-clamp-4 text-caption">{review.quote}</span>

      <span className="mt-auto flex flex-col gap-0.5 border-t border-solid border-border pt-2.5 text-xs">
        <span className="font-bold text-ink">
          {review.reviewerName}
          {review.reviewerCountry && <span className="font-normal text-muted-foreground"> · {review.reviewerCountry}</span>}
        </span>
        <span className="text-muted-foreground">
          {topic} · Review of {businessName} · {formatCalendarDate(review.reviewedOn)}
        </span>
        <span className="text-muted-foreground">
          {count === 0 ? "On no website" : `On ${count} website${count === 1 ? "" : "s"}`}
          {addedOnName && ` · added on ${addedOnName}`}
        </span>
      </span>
    </Link>
  );
};
