import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonLines } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const TOC_WIDTHS = ["w-32", "w-44", "w-36", "w-40", "w-28", "w-36"] as const;

/** A section of the article: its H2 and a paragraph. */
const SkeletonSection = () => (
  <div className="flex flex-col gap-5 pt-3">
    <SkeletonBlock className="h-9 w-3/4 bg-field/60" />
    <SkeletonLines count={5} />
  </div>
);

/**
 * A travel guide in outline (BlogArticlePage), for the `[slug]` route's loading.tsx when a guide is opened: the top with
 * breadcrumb, pills, a two-line title and intro, the byline and the 21:9 cover; then the article (the short answer on
 * fur, sections) beside the rail ("In this guide" and the night help box). Each part at its real size.
 */
export const BlogArticleSkeleton = () => (
  <PageLoading>
    <div className="pt-[clamp(32px,5vw,56px)] pb-7">
      <div className="wrap flex flex-col gap-4.5">
        <SkeletonBlock className="h-5 w-64 bg-line" />
        <div className="flex gap-2">
          <SkeletonBlock className="h-7 w-24 rounded-full bg-mist" />
          <SkeletonBlock className="h-7 w-44 rounded-full bg-fur" />
        </div>
        <div className="flex max-w-225 flex-col gap-1">
          <SkeletonBlock className="h-[clamp(36px,4.6vw,58px)] w-full bg-field/60" />
          <SkeletonBlock className="h-[clamp(36px,4.6vw,58px)] w-1/2 bg-field/60" />
        </div>
        <div className="max-w-190">
          <SkeletonLines count={2} size="lead" />
        </div>
        <div className="flex items-center gap-3">
          <SkeletonBlock className="size-10 rounded-full bg-night/80" />
          <SkeletonBlock className="h-4.5 w-72 bg-line" />
        </div>
        <SkeletonBlock className="mt-2 aspect-16/10 min-h-60 w-full rounded-lg bg-mist sm:aspect-21/9" />
      </div>
    </div>
    <div className="wrap flex flex-wrap items-start gap-12 pb-[clamp(56px,8vw,96px)]">
      <div className="flex min-w-0 max-w-190 flex-[999_1_600px] flex-col gap-5.5">
        <SkeletonBlock className="h-13 w-full rounded-lg bg-snow lg:hidden" />
        <SkeletonBlock className="h-36 w-full rounded-lg bg-fur" />
        <SkeletonLines count={4} />
        <SkeletonSection />
        <SkeletonSection />
      </div>
      <div className="flex min-w-0 flex-[1_1_280px] flex-col gap-4">
        <div className="flex flex-col gap-2 rounded-lg border border-solid border-line bg-snow p-5 max-lg:hidden">
          <SkeletonBlock className="h-4.5 w-28 bg-line" />
          {TOC_WIDTHS.map((width, index) => (
            <SkeletonBlock key={index} className={`h-4 ${width} my-3 bg-line`} />
          ))}
        </div>
        <SkeletonBlock className="h-60 w-full rounded-lg bg-night/90" />
      </div>
    </div>
  </PageLoading>
);
