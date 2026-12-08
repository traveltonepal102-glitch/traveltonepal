import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  eyebrow?: string;
  title: string;
  /** On the dark bands (charcoal or red): white words and label. */
  isOnDark?: boolean;
  /** A line under the heading. */
  children?: ReactNode;
};

/** A section's small label after the logo's three summits, its H2 and the line under it (design: every section's heading). */
export const SectionHeading = ({ id, eyebrow, title, isOnDark = false, children }: SectionHeadingProps) => (
  <div className={`flex flex-col gap-3 [--text-measure:none] ${isOnDark ? "text-white/85" : ""}`}>
    {eyebrow && <span className={`eyebrow eyebrow-peak ${isOnDark ? "text-white" : ""}`}>{eyebrow}</span>}
    <h2 id={id} className={isOnDark ? "text-white" : ""}>
      {title}
    </h2>
    {children}
  </div>
);
