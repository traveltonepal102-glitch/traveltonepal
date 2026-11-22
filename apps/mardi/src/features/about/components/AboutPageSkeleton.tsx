import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonEyebrow, SkeletonHeading, SkeletonLines, SkeletonTitle } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const STATS = [1, 2, 3] as const;
const BELIEFS = [1, 2, 3, 4] as const;

/**
 * The About page in outline (design: V2About): the paper banner (breadcrumb, label, a two-line title, the intro and the
 * stat cards beside the 4:3 photo), then "What we believe" with its four cards and the dark safety strip.
 */
export const AboutPageSkeleton = () => (
  <PageLoading>
    <div className="banner">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div>
          <div className="flex h-6 items-center">
            <SkeletonBlock className="h-3 w-28 bg-rule" />
          </div>
          <div className="mt-4.5">
            <SkeletonEyebrow />
          </div>
          <div className="mt-1.5 flex flex-col">
            <SkeletonTitle width="w-11/12" />
            <SkeletonTitle width="w-2/5" />
          </div>
          <div className="mt-2.5 max-w-[64ch]">
            <SkeletonLines count={2} />
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            {STATS.map((stat) => (
              <div key={stat} className="card flex min-w-42.5 flex-col gap-2 px-5 py-3.5 max-sm:flex-1">
                <SkeletonBlock className="h-7 w-16 bg-control/70" />
                <SkeletonBlock className="h-3.5 w-24 bg-rule" />
              </div>
            ))}
          </div>
        </div>
        <SkeletonBlock className="aspect-4/3 rounded-xl bg-rule" />
      </div>
    </div>

    {/* BeliefsSection */}
    <div className="wrap py-12">
      <SkeletonHeading hasIntro />
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {BELIEFS.map((belief) => (
          <div key={belief} className="card flex flex-col gap-3 p-5">
            <SkeletonBlock className="size-10 rounded-lg bg-tint-line" />
            <SkeletonBlock className="h-4.5 w-2/3 bg-control/70" />
            <SkeletonLines count={2} size="small" />
          </div>
        ))}
      </div>
      <SkeletonBlock className="mt-4 h-21 rounded-xl bg-night/90" />
    </div>
  </PageLoading>
);
