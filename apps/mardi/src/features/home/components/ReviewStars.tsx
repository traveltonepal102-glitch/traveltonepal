import { TrailIcon } from "@/components/ui/TrailIcon";

const STARS = 5;

/** A rating as five stars in sun-deep, the ones above it hollow; one image for screen readers. */
export const ReviewStars = ({ rating, size = 15 }: { rating: number; size?: number }) => {
  const filled = Math.round(rating);
  return (
    <span role="img" aria-label={`${rating} out of ${STARS} stars`} className="inline-flex flex-none gap-0.5 text-sun-deep">
      {Array.from({ length: STARS }, (_, star) => (
        <TrailIcon key={star} name="star" size={size} className={star < filled ? "fill-sun-deep" : "text-control"} />
      ))}
    </span>
  );
};
