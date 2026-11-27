import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const PILLS = [1, 2, 3, 4, 5] as const;

/** The hero's price card in outline (HeroPriceCard): the price, the group pills, the start date, its line and "Check my date". */
export const HeroCardSkeleton = () => (
  <div className="flex flex-[0_1_380px] flex-col gap-3.5 rounded-lg bg-snow p-6 max-sm:p-5">
    <div className="flex items-start justify-between gap-2.5">
      <div className="flex flex-col gap-1.5">
        <SkeletonBlock className="h-3.5 w-32 bg-line" />
        <SkeletonBlock className="h-9 w-36 bg-field/60" />
      </div>
      <SkeletonBlock className="h-7 w-30 rounded-full bg-mist" />
    </div>
    <div className="flex flex-col gap-1.5">
      <SkeletonBlock className="h-3.5 w-28 bg-line" />
      <div className="grid grid-cols-5 gap-1">
        {PILLS.map((pill) => (
          <SkeletonBlock key={pill} className="h-11 rounded-full bg-line" />
        ))}
      </div>
    </div>
    <div className="flex flex-col gap-1.5">
      <SkeletonBlock className="h-3.5 w-20 bg-line" />
      <SkeletonBlock className="h-11.5 w-full rounded-sm bg-sand" />
    </div>
    <SkeletonBlock className="h-4 w-4/5 bg-line" />
    <SkeletonBlock className="h-12.5 w-full bg-rust/30" />
  </div>
);
