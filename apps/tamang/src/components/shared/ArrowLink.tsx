import Link from "next/link";
import type { ReactNode } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  /** Extra classes, e.g. a colour on a dark card or `self-start` in a column. */
  className?: string;
};

/** A small bold link to more ("Meet the team", "View all treks") with the website's arrow icon, which moves on hover. */
export const ArrowLink = ({ href, children, className = "" }: ArrowLinkProps) => (
  <Link href={href} className={`group/arrow inline-flex min-h-11 items-center gap-1.5 text-sm font-bold ${className}`}>
    {children}
    <TrailIcon name="arrow" size={16} className="transition-transform group-hover/arrow:translate-x-0.5 motion-reduce:transition-none" />
  </Link>
);
