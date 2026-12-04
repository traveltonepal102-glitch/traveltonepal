import type { ReactNode } from "react";

type TripHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  /** "card": inside a white card (26–34px); "block": a section on the cream page (28–38px), as the overview and itinerary. */
  size?: "card" | "block";
  /** A button or link at the heading's right (design: "Open all days", "Download map (PDF)", "All reviews on Google"). */
  action?: ReactNode;
  /** The line under the heading. */
  children?: ReactNode;
};

const SIZES = { card: "text-[clamp(26px,3vw,34px)]! leading-[1.15]!", block: "text-[clamp(28px,3.4vw,38px)]! leading-[1.12]!" } as const;

/** A trek block's spaced clay label and H2 (design: Main, `.lbl` over the heading), a button beside it, the line under it. */
export const TripHeading = ({ id, eyebrow, title, size = "card", action, children }: TripHeadingProps) => {
  const heading = (
    <div className="flex min-w-0 flex-col gap-2.5">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className={SIZES[size]}>
        {title}
      </h2>
    </div>
  );
  return (
    <div className="flex flex-col [--text-measure:none]">
      {action ? (
        <div className="flex flex-wrap items-end justify-between gap-3">
          {heading}
          {action}
        </div>
      ) : (
        heading
      )}
      {children}
    </div>
  );
};
