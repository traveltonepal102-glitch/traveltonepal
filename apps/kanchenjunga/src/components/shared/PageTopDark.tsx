import type { ReactNode } from "react";

import { Breadcrumbs } from "./Breadcrumbs";

type PageTopDarkProps = {
  crumbs: readonly { label: string; href?: string }[];
  /** The small label above the H1 ("" for none). */
  eyebrow: string;
  heading: string;
  intro?: string;
  /** What follows the intro (the blog search, the office's hours). */
  children?: ReactNode;
  className?: string;
};

/**
 * The charcoal top of an inner page (design: `page_top`, Plan your trip and Contact): the logo's K faint behind it,
 * the breadcrumb, the label with the three summits, the H1 and its intro.
 */
export const PageTopDark = ({ crumbs, eyebrow, heading, intro, children, className = "pb-14 md:pb-18" }: PageTopDarkProps) => (
  <div className="relative overflow-hidden bg-charcoal text-white">
    <span aria-hidden="true" className="absolute -top-22 right-4 aspect-605/855 w-60 bg-[url(/brand/k-mark-white.svg)] bg-contain bg-no-repeat opacity-6 md:right-10 md:w-90" />
    <div className={`wrap relative pt-8 md:pt-10 ${className}`}>
      <Breadcrumbs items={crumbs} isOnDark />
      {eyebrow && <p className="eyebrow eyebrow-peak mt-9 text-white md:mt-12">{eyebrow}</p>}
      <h1 className={`max-w-225 text-white ${eyebrow ? "mt-4.5" : "mt-9 md:mt-12"}`}>{heading}</h1>
      {intro && <p className="mt-5 max-w-180 text-[19px] leading-7.5 text-white/88">{intro}</p>}
      {children}
    </div>
  </div>
);
