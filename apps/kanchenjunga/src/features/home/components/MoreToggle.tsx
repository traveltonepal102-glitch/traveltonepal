"use client";

import type { ReactNode } from "react";
import { useId, useState } from "react";

type MoreToggleProps = {
  /** The whole list, drawn on the server; the parts to fold carry `group-data-[open=false]/more:hidden`. */
  children: ReactNode;
  moreLabel: string;
  lessLabel: string;
  /** The button under a grid is centred (the suitability points); under a list it starts on the left. */
  isCentered?: boolean;
};

/**
 * "Show all" under a list (design: the suitability points, the teahouse notes): everything is in the HTML from the start,
 * the extra parts only hidden, so search engines read them all.
 */
export const MoreToggle = ({ children, moreLabel, lessLabel, isCentered = false }: MoreToggleProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();
  return (
    <div data-open={isOpen} className={`group/more flex flex-col gap-2 ${isCentered ? "items-center" : "items-start"}`}>
      <div id={id} className="w-full">
        {children}
      </div>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={() => setIsOpen((current) => !current)}
        className="inline-flex min-h-11 cursor-pointer items-center border-0 bg-transparent p-0 font-[inherit] text-base font-bold text-rhodo underline underline-offset-5 hover:text-rhodo-deep"
      >
        {isOpen ? lessLabel : moreLabel}
      </button>
    </div>
  );
};
