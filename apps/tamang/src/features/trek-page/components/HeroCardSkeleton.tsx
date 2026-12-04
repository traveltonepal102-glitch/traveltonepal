import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const TIERS = [1, 2, 3, 4, 5] as const;
const CONTACTS = ["bg-rust/30", "bg-line", "bg-line"] as const;

/**
 * The price card beside the sections in outline (PriceCard): the slab head with the days and the price, the group
 * rows, the summary on cream, "Enquire", the three small ways to write and the note; then the trip planner. Before the
 * sections below 1100px, as the card is.
 */
export const HeroCardSkeleton = () => (
  <div className="flex max-w-95 min-w-0 flex-[1_1_380px] flex-col gap-3.5 max-[1099px]:order-first max-[1099px]:max-w-none">
    <div className="overflow-hidden rounded-md border border-solid border-line bg-snow">
      <div className="slab flex flex-col gap-2.5 px-5.5 py-5">
        <SkeletonBlock className="h-4 w-44 bg-white/15" />
        <SkeletonBlock className="h-9 w-56 bg-white/25" />
      </div>
      <div className="flex flex-col px-5.5 pt-4.5 pb-1.5">
        <SkeletonBlock className="mb-2 h-4 w-full bg-sand" />
        {TIERS.map((tier) => (
          <div key={tier} className="flex h-12.5 items-center border-0 border-b border-solid border-line-soft px-2.5">
            <SkeletonBlock className="h-4.5 w-full bg-sand" />
          </div>
        ))}
      </div>
      <SkeletonBlock className="mx-5.5 mt-2.5 h-17 rounded-sm bg-paper" />
      <div className="flex flex-col gap-2.5 px-5.5 pt-4.5 pb-5.5">
        <SkeletonBlock className="h-12.5 w-full bg-rust/40" />
        <div className="grid grid-cols-3 gap-2">
          {CONTACTS.map((tone, index) => (
            <SkeletonBlock key={index} className={`h-11.5 ${tone}`} />
          ))}
        </div>
        <SkeletonBlock className="mx-auto h-3.5 w-56 bg-sand" />
      </div>
    </div>
    <div className="flex items-center gap-3.5 rounded-md border border-solid border-line bg-snow px-4.5 py-4">
      <SkeletonBlock className="size-13 rounded-full bg-sand" />
      <SkeletonBlock className="h-15 w-48 bg-sand" />
    </div>
  </div>
);
