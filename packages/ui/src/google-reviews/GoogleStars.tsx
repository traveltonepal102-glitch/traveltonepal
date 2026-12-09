type GoogleStarsProps = {
  /** Filled stars out of five (rounded). */
  rating: number;
  /** Read by screen readers, e.g. "5 out of 5 stars"; without one the stars are decorative. */
  label?: string;
  size?: number;
};

const STAR_COUNT = 5;
const STAR_PATH = "M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z";

/** Five stars as Google draws them: its yellow for the rating, its light grey for the rest. */
export const GoogleStars = ({ rating, label, size = 14 }: GoogleStarsProps) => {
  const filled = Math.round(rating);
  return (
    <span role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className="inline-flex flex-none gap-px">
      {Array.from({ length: STAR_COUNT }, (_, star) => (
        <svg key={star} viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" className={star < filled ? "fill-google-star" : "fill-google-line"}>
          <path d={STAR_PATH} />
        </svg>
      ))}
    </span>
  );
};
