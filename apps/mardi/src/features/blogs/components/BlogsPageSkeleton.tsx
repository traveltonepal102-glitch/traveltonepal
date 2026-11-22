import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonCards, SkeletonLines, SkeletonPageTop } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const TOPIC_WIDTHS = ["w-22", "w-22", "w-32", "w-34"] as const;

/**
 * The blog list in outline (BlogsPage, also its `/blogs/page/2`… pages; design: V2Blogs): the paper banner, the search
 * pill beside the topic pills, the "Start here" card (photo beside its words), then "Latest posts" and the cards three across.
 */
export const BlogsPageSkeleton = () => (
  <PageLoading>
    <SkeletonPageTop introLines={2} />
    <div className="wrap pt-6 pb-14">
      <div className="flex flex-wrap items-center gap-3">
        <SkeletonBlock className="h-11.5 w-full max-w-90 flex-[1_1_260px] rounded-full bg-rule" />
        <div className="flex gap-2 overflow-hidden py-1">
          {TOPIC_WIDTHS.map((width, index) => (
            <SkeletonBlock key={index} className={`h-10 flex-none ${width} rounded-full bg-rule`} />
          ))}
        </div>
      </div>

      {/* FeaturedBlogCard */}
      <div className="card mt-5.5 grid overflow-hidden lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <SkeletonBlock className="aspect-16/10 rounded-none bg-rule" />
        <div className="flex flex-col justify-center gap-2.5 px-8 py-7 max-sm:p-5">
          <SkeletonBlock className="h-3 w-1/2 bg-rule" />
          <SkeletonBlock className="h-7 w-full bg-control/70" />
          <SkeletonBlock className="h-7 w-2/3 bg-control/70" />
          <SkeletonLines count={2} />
          <div className="mt-1.5 flex items-center gap-2.5">
            <SkeletonBlock className="size-8.5 rounded-full bg-rule" />
            <SkeletonBlock className="h-3.5 w-48 bg-rule" />
          </div>
        </div>
      </div>

      <div className="mt-10 flex h-7.5 items-center justify-between">
        <SkeletonBlock className="h-5 w-40 bg-control/70" />
        <SkeletonBlock className="h-3.5 w-14 bg-rule" />
      </div>
      <div className="mt-4">
        <SkeletonCards count={6} gridClassName="sm:grid-cols-2 lg:grid-cols-3" />
      </div>
    </div>
  </PageLoading>
);
