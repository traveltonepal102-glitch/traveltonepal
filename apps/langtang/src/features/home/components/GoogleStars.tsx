import { TrailIcon } from "@/components/ui/TrailIcon";

type GoogleStarsProps = {
  /** Filled stars out of five (rounded). */
  rating: number;
  /** Read by screen readers, e.g. "5 out of 5 stars"; without one the stars are decorative. */
  label?: string;
  size?: number;
};

const STAR_COUNT = 5;

/** Five stars as Google draws them: its yellow for the rating, its light grey for the rest. */
export const GoogleStars = ({ rating, label, size = 14 }: GoogleStarsProps) => {
  const filled = Math.round(rating);
  return (
    <span role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className="inline-flex flex-none gap-px">
      {Array.from({ length: STAR_COUNT }, (_, star) => (
        <TrailIcon key={star} name="star" size={size} className={star < filled ? "fill-google-star text-google-star" : "fill-google-line text-google-line"} />
      ))}
    </span>
  );
};
