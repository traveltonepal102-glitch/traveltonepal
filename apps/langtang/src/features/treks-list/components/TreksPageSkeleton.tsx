import { SkeletonCards, SkeletonLines } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

/**
 * The Treks page while it loads: the night band (breadcrumb, label, the one-line title, the intro, the four facts and
 * the guides search along its bottom), then three trek cards, at their real sizes.
 */
export const TreksPageSkeleton = () => (
  <div className="pb-[clamp(56px,8vw,96px)]">
    <div className="bg-night">
      <div className="wrap flex flex-col gap-4.5 pt-[clamp(40px,6vw,64px)]">
        <SkeletonBlock className="h-5 w-28 bg-white/15" />
        <SkeletonBlock className="h-4.5 w-64 bg-white/15" />
        <div className="flex h-[clamp(37.5px,4.58vw,58.3px)] items-center">
          <SkeletonBlock className="h-[80%] w-3/5 max-w-160 bg-white/25" />
        </div>
        <div className="max-w-150">
          <SkeletonLines count={2} size="lead" tone="dark" />
        </div>
        <div className="mt-4 grid grid-cols-4 border-0 border-t border-solid border-night-line max-md:grid-cols-2">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="flex flex-col gap-2 py-5 pr-4 md:not-first:pl-6 max-md:even:pl-4">
              <SkeletonBlock className="h-[clamp(30px,3.1vw,40px)] w-24 bg-white/25" />
              <SkeletonBlock className="h-5 w-28 bg-white/15" />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 border-0 border-t border-solid border-night-line bg-night-raised">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-6">
          <div className="flex flex-[1_1_300px] flex-col gap-2">
            <SkeletonBlock className="h-6 w-44 bg-white/25" />
            <SkeletonBlock className="h-5 w-80 max-w-full bg-white/15" />
          </div>
          <SkeletonBlock className="h-[59px] w-full max-w-130 flex-[1_1_420px] rounded-full bg-white/15" />
        </div>
      </div>
    </div>
    <div className="wrap pt-[clamp(32px,5vw,56px)]">
      <SkeletonCards count={3} gridClassName="grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))]" />
    </div>
  </div>
);
