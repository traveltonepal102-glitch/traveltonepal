import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonHeading, SkeletonLines, SkeletonTitle } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const STATS = [1, 2, 3, 4] as const;
const BELIEFS = [1, 2, 3, 4] as const;

/**
 * The About page in outline: AboutHero (words and buttons beside the photo, the numbers under both), the four belief
 * cards under their centred heading, and the start of "We listen first" beside its card.
 */
export const AboutPageSkeleton = () => (
  <PageLoading>
    {/* AboutHero */}
    <div className="overflow-hidden bg-snow">
      <div className="wrap pt-8 md:pt-10">
        <SkeletonBlock className="h-5.5 w-36 bg-line" />
        <div className="mt-8 flex flex-col gap-10 md:mt-10 lg:flex-row lg:gap-16">
          <div className="flex min-w-0 flex-1 flex-col lg:pb-14">
            <SkeletonBlock className="h-4.5 w-52 bg-line" />
            {/* The title runs to three lines beside the photo, the intro to four */}
            <div className="mt-4.5 flex flex-col">
              <SkeletonTitle width="w-11/12" />
              <SkeletonTitle width="w-full" />
              <SkeletonTitle width="w-2/5" />
            </div>
            <div className="mt-5.5">
              <SkeletonLines count={4} size="lead" />
            </div>
            <div className="mt-7.5 flex gap-2.5 max-sm:flex-col">
              <SkeletonBlock className="h-12 w-44 rounded-brand bg-field/60 max-sm:w-full" />
              <SkeletonBlock className="h-12 w-48 rounded-full bg-line max-sm:w-full" />
            </div>
          </div>
          <SkeletonBlock className="aspect-4/3 rounded-brand bg-line lg:aspect-auto lg:min-h-120 lg:flex-[0_1_520px] lg:rounded-b-none" />
        </div>
      </div>
      <div className="wrap mt-10 lg:mt-0">
        <div className="grid grid-cols-2 rounded-t-brand border border-b-0 border-line bg-white lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat} className="flex flex-col gap-2 px-5.5 py-5">
              <SkeletonBlock className="h-8 w-20 bg-field/60" />
              <SkeletonBlock className="h-3.5 w-28 bg-line" />
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* BeliefsOverview */}
    <div className="wrap py-11 md:py-16">
      <div className="mx-auto flex max-w-180 flex-col items-center gap-3.5">
        <SkeletonBlock className="h-4.5 w-36 bg-line" />
        <SkeletonBlock className="h-10 w-full max-w-150 bg-field/60" />
        <SkeletonBlock className="h-10 w-40 bg-field/60" />
      </div>
      <div className="mt-11 grid gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
        {BELIEFS.map((belief) => (
          <div key={belief} className="flex flex-col gap-3.5 rounded-lg border border-line bg-white p-7">
            <SkeletonBlock className="size-12 rounded-brand bg-rhodo-tint" />
            <SkeletonBlock className="h-7 w-2/3 bg-field/60" />
            <SkeletonLines count={3} />
            <SkeletonBlock className="h-5 w-32 bg-line" />
          </div>
        ))}
      </div>
    </div>

    {/* ListenSection, the first belief */}
    <div className="bg-snow py-11 md:py-16">
      <div className="wrap flex flex-col gap-12 lg:flex-row lg:gap-16">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <SkeletonHeading />
          <SkeletonLines count={5} />
        </div>
        <SkeletonBlock className="h-96 rounded-lg bg-white lg:flex-[0_1_520px]" />
      </div>
    </div>
  </PageLoading>
);
