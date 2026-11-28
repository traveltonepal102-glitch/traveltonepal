import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const TIERS = [1, 2, 3, 4, 5] as const;
const CONTACTS = ["bg-rust/30", "bg-whatsapp/30", "bg-viber/30"] as const;

/**
 * The price card beside the sections in outline (PriceCard): the price, "See cost inclusion", the group rows on mist,
 * the expert, "Book this trek" and the three ways to reach us. Before the sections below 1100px, as the card is.
 */
export const HeroCardSkeleton = () => (
  <div className="card flex max-w-93 min-w-0 flex-[1_1_320px] flex-col p-6! max-[1099px]:order-first max-[1099px]:max-w-none">
    <SkeletonBlock className="mx-auto h-10 w-52 bg-line" />
    <SkeletonBlock className="mx-auto mt-3.5 h-3.5 w-40 bg-mist" />
    <div className="mt-3.5 flex flex-col gap-4 rounded-[10px] bg-mist px-4 pt-3.5 pb-4">
      <SkeletonBlock className="h-4.5 w-full bg-glacier/40" />
      {TIERS.map((tier) => (
        <SkeletonBlock key={tier} className="h-5 w-full bg-glacier/25" />
      ))}
    </div>
    <SkeletonBlock className="mt-5 h-3.5 w-32 bg-sand" />
    <div className="mt-2.5 flex items-center gap-3.5">
      <SkeletonBlock className="size-13 rounded-full bg-sand" />
      <SkeletonBlock className="h-9 w-28 bg-sand" />
    </div>
    <SkeletonBlock className="mt-4 h-12.5 w-full rounded-full bg-panda/40" />
    {CONTACTS.map((tone) => (
      <SkeletonBlock key={tone} className={`mt-2.5 h-12.5 w-full ${tone}`} />
    ))}
  </div>
);
