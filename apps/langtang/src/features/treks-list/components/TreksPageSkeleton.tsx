import { SkeletonCards, SkeletonLines, SkeletonTitle } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

/** The Treks page while it loads: breadcrumb, eyebrow, the one-line title, the two-line intro and three trek cards, at their real sizes. */
export const TreksPageSkeleton = () => (
  <div className="pb-[clamp(56px,8vw,96px)]">
    <div className="wrap flex flex-col gap-4.5 pt-[clamp(40px,6vw,72px)] pb-[clamp(32px,5vw,48px)]">
      <SkeletonBlock className="h-5 w-28 bg-line" />
      <SkeletonBlock className="h-4.5 w-64 bg-line" />
      <SkeletonTitle width="w-3/5 max-w-160" />
      <div className="max-w-140">
        <SkeletonLines count={2} size="lead" />
      </div>
    </div>
    <div className="wrap">
      <SkeletonCards count={3} gridClassName="grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))]" />
    </div>
  </div>
);
