import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonLines } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const TOPIC_WIDTHS = ["w-14", "w-24", "w-40", "w-36", "w-32"] as const;

/** A card of the list (BlogPostCard): the 16:10 photo, the topic, two title lines, the words and the date. */
const SkeletonPostCard = () => (
  <div className="flex flex-col overflow-hidden rounded-lg border border-solid border-line bg-paper">
    <SkeletonBlock className="aspect-16/10 rounded-none bg-mist" />
    <div className="flex flex-col gap-2 px-5 pt-4.5 pb-5.5">
      <SkeletonBlock className="h-3.5 w-24 bg-line" />
      <SkeletonBlock className="h-6 w-11/12 bg-field/60" />
      <SkeletonBlock className="h-6 w-2/3 bg-field/60" />
      <SkeletonBlock className="mt-1 h-4 w-full bg-line" />
      <SkeletonBlock className="h-4 w-1/2 bg-line" />
    </div>
  </div>
);

/**
 * The travel guides page in outline (BlogsPage, also /blogs/page/2…): the title with the search pill beside the night
 * "Start with these" card, the featured guide, then the white "All guides" band with its topics and cards three across.
 */
export const BlogsPageSkeleton = () => (
  <PageLoading>
    <div className="pt-[clamp(40px,6vw,72px)] pb-[clamp(32px,5vw,56px)]">
      <div className="wrap flex flex-wrap items-start gap-10">
        <div className="flex flex-[1_1_520px] flex-col gap-4.5">
          <SkeletonBlock className="h-5 w-40 bg-line" />
          <SkeletonBlock className="h-4.5 w-52 bg-line" />
          <div className="flex flex-col gap-1">
            <SkeletonBlock className="h-[clamp(38px,4.8vw,60px)] w-full bg-field/60" />
            <SkeletonBlock className="h-[clamp(38px,4.8vw,60px)] w-3/5 bg-field/60" />
          </div>
          <div className="max-w-140">
            <SkeletonLines count={2} size="lead" />
          </div>
          <SkeletonBlock className="h-[59px] w-full max-w-130 rounded-full bg-snow" />
        </div>
        <SkeletonBlock className="h-68 flex-[1_1_340px] rounded-lg bg-night/90" />
      </div>
    </div>
    <div className="wrap pb-[clamp(40px,6vw,64px)]">
      <SkeletonBlock className="h-80 w-full rounded-lg bg-snow" />
    </div>
    <div className="border-0 border-y border-solid border-line bg-snow py-[clamp(48px,7vw,80px)]">
      <div className="wrap flex flex-col gap-6">
        <div className="flex items-end justify-between gap-8">
          <SkeletonBlock className="h-11 w-56 bg-field/60" />
          <SkeletonBlock className="h-4.5 w-24 bg-line" />
        </div>
        <div className="flex gap-2 overflow-hidden">
          {TOPIC_WIDTHS.map((width) => (
            <SkeletonBlock key={width} className={`h-11 flex-none ${width} rounded-full bg-line`} />
          ))}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <SkeletonPostCard key={index} />
          ))}
        </div>
      </div>
    </div>
  </PageLoading>
);
