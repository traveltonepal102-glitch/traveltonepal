import type { CSSProperties } from "react";

type GoogleStarsProps = {
  /** Filled stars out of five (rounded). */
  rating: number;
  /** Read by screen readers, e.g. "5 out of 5 stars"; without one the stars are decorative. */
  label?: string;
  size?: number;
};

const DEFAULT_SIZE = 14;
const STAR_COUNT = 5;

/**
 * Five stars as Google draws them: its yellow for the rating, its light grey for the rest. One element drawn by
 * `.google-stars` in google-reviews.css, so a card doesn't carry five SVGs in its HTML and payload.
 */
export const GoogleStars = ({ rating, label, size = DEFAULT_SIZE }: GoogleStarsProps) => {
  const filled = Math.min(STAR_COUNT, Math.max(0, Math.round(rating)));
  const style = { "--filled": filled, ...(size === DEFAULT_SIZE ? {} : { "--star": `${size}px` }) } as CSSProperties;
  return <span role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className="google-stars" style={style} />;
};
