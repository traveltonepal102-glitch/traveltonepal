import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonCards, SkeletonDarkTop, SkeletonLines } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const TOPIC_WIDTHS = ["w-28", "w-24", "w-36", "w-36"] as const;

/**
 * The blog list in outline (BlogsPage, also its `/blogs/page/2`… pages): the charcoal top with the search, the large
 * "Start here" guide, then the heading, the topics and the cards three across.
 */
export const BlogsPageSkeleton = () => (
  <PageLoading>
    <SkeletonDarkTop introLines={2}>
      <div className="mt-9 flex max-w-160 gap-2.5">
        <SkeletonBlock className="h-14 flex-1 rounded-full bg-white/25" />
        <SkeletonBlock className="h-14 w-28 rounded-full bg-white/15" />
      </div>
    </SkeletonDarkTop>

    {/* BlogStartHere */}
    <div className="wrap pt-12 pb-2 md:pt-12">
      <SkeletonBlock className="mb-4.5 h-4.5 w-28 bg-line" />
      <div className="flex overflow-hidden rounded-lg bg-snow max-lg:flex-col">
        <SkeletonBlock className="aspect-16/10 rounded-none bg-rhodo-tint lg:w-[58%] lg:flex-none" />
        <div className="flex flex-1 flex-col justify-center gap-4 p-6 md:p-12">
          <SkeletonBlock className="h-7 w-24 bg-line" />
          <div className="flex flex-col gap-2">
            <SkeletonBlock className="h-9 w-full bg-field/60" />
            <SkeletonBlock className="h-9 w-3/4 bg-field/60" />
          </div>
          <SkeletonLines count={2} />
          <SkeletonBlock className="h-10 w-52 bg-line" />
          <SkeletonBlock className="h-12 w-44 bg-field/60" />
        </div>
      </div>
    </div>

    {/* BlogExplorer */}
    <div className="wrap pt-10 pb-11 md:pt-12 md:pb-16">
      <div className="flex items-end justify-between gap-5">
        <SkeletonBlock className="h-10 w-48 bg-field/60" />
        <SkeletonBlock className="h-4.5 w-20 bg-line" />
      </div>
      <div className="mt-5.5 flex flex-wrap gap-2.5">
        {TOPIC_WIDTHS.map((width, index) => (
          <SkeletonBlock key={index} className={`h-11 ${width} rounded-full bg-line`} />
        ))}
      </div>
      <div className="mt-8">
        <SkeletonCards count={6} gridClassName="md:grid-cols-2 lg:grid-cols-3" />
      </div>
    </div>
  </PageLoading>
);
