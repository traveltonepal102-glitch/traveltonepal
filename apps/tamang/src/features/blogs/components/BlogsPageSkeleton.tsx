import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonLines } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const TOPIC_WIDTHS = ["w-14", "w-40", "w-28", "w-40", "w-36"] as const;

/** A card of the list (BlogPostCard): the 16:10 photo, two title lines, the words and the reading time. */
const SkeletonPostCard = () => (
  <div className="flex flex-col overflow-hidden rounded-md border border-solid border-line bg-snow">
    <SkeletonBlock className="aspect-16/10 rounded-none bg-sand" />
    <div className="flex flex-col gap-2.5 px-5.5 pt-5 pb-6">
      <SkeletonBlock className="h-6 w-11/12 bg-field/60" />
      <SkeletonBlock className="h-6 w-2/3 bg-field/60" />
      <SkeletonBlock className="h-4 w-full bg-line" />
      <SkeletonBlock className="h-4 w-1/2 bg-line" />
      <SkeletonBlock className="mt-1 h-3.5 w-full bg-line" />
    </div>
  </div>
);

/**
 * The travel guides page in outline (BlogsPage, also /blogs/page/2…): the charcoal top with the title beside "Start
 * with these" and the search, the slab band, the featured card, the topics, the cards three across and "Ready to walk it?".
 */
export const BlogsPageSkeleton = () => (
  <PageLoading>
    <div className="bg-night">
      <div className="wrap grid items-end gap-x-14 gap-y-8 pt-[clamp(40px,6vw,72px)] pb-[clamp(36px,5vw,56px)] min-[800px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="flex flex-col gap-4.5">
          <SkeletonBlock className="h-5 w-40 bg-white/15" />
          <SkeletonBlock className="h-[clamp(36px,4.9vw,57px)] w-full bg-white/25" />
          <SkeletonBlock className="h-[clamp(36px,4.9vw,57px)] w-3/4 bg-white/25" />
          <div className="max-w-140">
            <SkeletonLines count={2} size="lead" tone="dark" />
          </div>
        </div>
        <div className="flex flex-col gap-7">
          <SkeletonBlock className="h-44 w-full bg-white/10" />
          <SkeletonBlock className="h-[86px] w-full bg-white/10" />
        </div>
      </div>
      <div className="slab h-10" />
    </div>
    <div className="wrap flex flex-col gap-9 pt-10 pb-20">
      <SkeletonBlock className="h-80 w-full border border-solid border-line bg-snow" />
      <div className="flex flex-wrap gap-2">
        {TOPIC_WIDTHS.map((width, index) => (
          <SkeletonBlock key={index} className={`h-11 flex-none ${width} rounded-full bg-line`} />
        ))}
      </div>
      <div className="grid gap-5 min-[600px]:grid-cols-2 min-[1000px]:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <SkeletonPostCard key={index} />
        ))}
      </div>
    </div>
  </PageLoading>
);
