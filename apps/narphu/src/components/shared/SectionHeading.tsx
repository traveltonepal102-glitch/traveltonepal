import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  eyebrow?: string;
  title: string;
  /** On the dark bands (the itinerary, "Why book with us"): light words, a light saffron label. */
  isOnDark?: boolean;
  /** A line under the heading. */
  children?: ReactNode;
};

/** A section's small label with its saffron dash, its H2 and the line under it, as wide as the section (decided 2026-11-22). */
export const SectionHeading = ({ id, eyebrow, title, isOnDark = false, children }: SectionHeadingProps) => (
  <div className={`flex flex-col gap-3 [--text-measure:none] ${isOnDark ? "text-on-maroon-muted" : ""}`}>
    {eyebrow && <span className={`eyebrow eyebrow-dash ${isOnDark ? "text-saffron-light" : ""}`}>{eyebrow}</span>}
    <h2 id={id} className={isOnDark ? "text-paper" : ""}>
      {title}
    </h2>
    {children}
  </div>
);
