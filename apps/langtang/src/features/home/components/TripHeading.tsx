import type { ReactNode } from "react";

type TripHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  /** "card": 28px, inside a white card; "block": 32px, over a list of cards (the itinerary, useful info). */
  size?: "card" | "block";
  /** The line under the heading. */
  children?: ReactNode;
};

/** A trip-page block's small label and H2 (design: .eb over a 28px or 32px heading), with its line under it. */
export const TripHeading = ({ id, eyebrow, title, size = "card", children }: TripHeadingProps) => (
  <div className="flex flex-col [--text-measure:none]">
    <p className="eyebrow mb-2 text-xs!">{eyebrow}</p>
    <h2 id={id} className={`${size === "card" ? "text-[28px]!" : "text-[32px]!"} leading-[1.1]! font-bold!`}>
      {title}
    </h2>
    {children}
  </div>
);
