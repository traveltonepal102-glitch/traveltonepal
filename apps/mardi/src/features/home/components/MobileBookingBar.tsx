import { buttonClass } from "@/components/ui/buttonStyles";
import { formatUsd } from "@/lib/format";

/**
 * The bar at the bottom of the screen up to 1000px (design: V2Home `.mobilebar`), where the booking card doesn't stay
 * in view: the lowest price per person and "Book now", which jumps to the card.
 */
export const MobileBookingBar = ({ fromPrice }: { fromPrice: number }) => (
  <div className="sticky bottom-0 z-20 flex items-center justify-between gap-3 border-0 border-t border-solid border-rule bg-snow px-(--gutter) py-2.5 shadow-[0_-4px_14px_rgba(0,0,0,.06)] min-[1001px]:hidden">
    <p className="m-0 leading-[1.2]">
      <span className="block text-[13px] leading-4.5 text-muted">From</span>
      <strong className="text-xl text-night">{formatUsd(fromPrice)}</strong> <span className="text-[13px] text-muted">/ person</span>
    </p>
    <a href="#book" className={buttonClass("primary")}>
      Book now
    </a>
  </div>
);
