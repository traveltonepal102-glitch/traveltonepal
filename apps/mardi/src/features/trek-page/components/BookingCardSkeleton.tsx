import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const GROUP_ROWS = [1, 2, 3, 4, 5] as const;

/**
 * The booking card (BookingCard) in outline at its real sizes: "From" and the price, the group prices as five 44px
 * rows, the team line, the start date, the two 46px buttons, the lines under them and the instant help row.
 */
export const BookingCardSkeleton = () => (
  <div className="min-[1001px]:sticky min-[1001px]:top-4 min-[1001px]:col-start-2 min-[1001px]:row-start-1">
    <div className="card p-5 shadow-[0_10px_30px_rgba(31,42,34,.10)]">
      <SkeletonBlock className="h-3 w-10 bg-rule" />
      <div className="mt-1 flex h-[37px] items-center gap-2">
        <SkeletonBlock className="h-8 w-24 bg-control/70" />
        <SkeletonBlock className="h-3.5 w-32 bg-rule" />
      </div>
      <SkeletonBlock className="mt-5 h-3 w-48 bg-rule" />
      <div className="mt-2 overflow-hidden rounded-[10px] border border-solid border-rule">
        {GROUP_ROWS.map((row) => (
          <div key={row} className="flex h-11 items-center justify-between border-0 border-t border-solid border-rule-soft px-3.5 first:border-t-0">
            <SkeletonBlock className="h-3.5 w-24 bg-rule" />
            <SkeletonBlock className="h-3.5 w-10 bg-control/70" />
          </div>
        ))}
      </div>
      <SkeletonBlock className="mt-2.5 h-3 w-44 bg-rule" />
      <SkeletonBlock className="mt-4 h-3 w-20 bg-rule" />
      <SkeletonBlock className="mt-2 h-11.5 w-full rounded-[10px] border border-solid border-control bg-snow" />
      <div className="mt-4 flex flex-col gap-2">
        <SkeletonBlock className="h-11.5 w-full rounded-full bg-forest/25" />
        <SkeletonBlock className="h-11.5 w-full rounded-full border-[1.5px] border-solid border-control bg-snow" />
      </div>
      <div className="mt-4 flex flex-col gap-1.5">
        <SkeletonBlock className="h-3.5 w-52 bg-rule" />
        <SkeletonBlock className="h-3.5 w-44 bg-rule" />
      </div>
      <div className="mt-4 flex items-center justify-between border-0 border-t border-solid border-rule-soft pt-3.5">
        <div className="flex flex-col gap-1.5">
          <SkeletonBlock className="h-2.5 w-20 bg-rule" />
          <SkeletonBlock className="h-4 w-32 bg-control/70" />
        </div>
        <div className="flex gap-2">
          <SkeletonBlock className="size-11 rounded-full border border-solid border-line bg-snow" />
          <SkeletonBlock className="size-11 rounded-full bg-wa/30" />
        </div>
      </div>
    </div>
  </div>
);
