import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  /** A small label above the heading (design: `.label`); most of the design's sections have none. */
  eyebrow?: string;
  title: string;
  /** On a dark band: white words. */
  isOnDark?: boolean;
  /** Centred (design: "Why book with us"). */
  isCentered?: boolean;
  /** A line under the heading, in the muted colour. */
  children?: ReactNode;
};

/** A section's head (design: `.sh`): the uppercase Mukta heading, optionally a label above it and a line under it. */
export const SectionHeading = ({ id, eyebrow, title, isOnDark = false, isCentered = false, children }: SectionHeadingProps) => (
  <div className={`flex flex-col gap-2 ${isCentered ? "mx-auto items-center text-center" : ""} ${isOnDark ? "text-on-night-text" : "text-muted"}`}>
    {eyebrow && <p className={`eyebrow ${isOnDark ? "text-on-night-muted" : ""}`}>{eyebrow}</p>}
    <h2 id={id} className={`section-heading ${isOnDark ? "text-snow" : ""}`}>
      {title}
    </h2>
    {children}
  </div>
);
