import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import { TRUST_WORDS } from "../words/trustWords";

const STARS = 5;

/** A rating as five stars in sun-deep, the ones above it hollow; one image for screen readers. */
export const ReviewStars = async ({ rating, size = 15 }: { rating: number; size?: number }) => {
  const { stars } = await localWords(TRUST_WORDS);
  const filled = Math.round(rating);
  return (
    <span role="img" aria-label={stars(rating, STARS)} className="inline-flex flex-none gap-0.5 text-sun-deep">
      {Array.from({ length: STARS }, (_, star) => (
        <TrailIcon key={star} name="star" size={size} className={star < filled ? "fill-sun-deep" : "text-control"} />
      ))}
    </span>
  );
};
