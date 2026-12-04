import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const TITLE_LINES = ["w-full", "w-11/12", "w-3/5"] as const;
const INTRO_LINES = ["w-full", "w-4/5"] as const;
const STATS = [1, 2, 3] as const;
const STORY_LINES = ["w-full", "w-full", "w-11/12", "w-full", "w-4/5", "w-full", "w-2/3"] as const;
const VALUES = [1, 2, 3, 4] as const;

/**
 * The About page in outline, at its real sizes: AboutHero on charcoal (label, a three-line title, the intro and the
 * numbers beside the logo box), the slab band, StorySection (the photo with its slanted top beside the story) and the
 * four values on their rule.
 */
export const AboutPageSkeleton = () => (
  <PageLoading>
    {/* AboutHero */}
    <div className="bg-night">
      <div className="wrap grid items-center gap-14 py-[clamp(44px,6vw,80px)] min-[800px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="flex flex-col gap-5">
          <SkeletonBlock className="h-5.25 w-28 bg-white/15" />
          <div className="flex flex-col">
            {TITLE_LINES.map((width) => (
              <div key={width} className="flex h-[calc(clamp(36px,5vw,56px)*1.06)] items-center">
                <SkeletonBlock className={`h-[80%] bg-white/25 ${width}`} />
              </div>
            ))}
          </div>
          <div className="flex max-w-140 flex-col">
            {INTRO_LINES.map((width) => (
              <div key={width} className="flex h-7.5 items-center">
                <SkeletonBlock className={`h-5 bg-white/15 ${width}`} />
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-10 gap-y-4 border-0 border-t border-solid border-night-line pt-5">
            {STATS.map((stat) => (
              <div key={stat} className="flex flex-col gap-1">
                <SkeletonBlock className="h-8 w-16 bg-rose/30" />
                <SkeletonBlock className="h-5 w-28 bg-white/15" />
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center gap-4.5 rounded-md border border-solid border-night-line p-8">
          <SkeletonBlock className="aspect-960/132 w-[min(100%,360px)] bg-white/15" />
          <SkeletonBlock className="h-24 w-full max-w-90 bg-white/10" />
        </div>
      </div>
      <div aria-hidden="true" className="slab h-12" />
    </div>

    {/* StorySection */}
    <div className="wrap grid items-center gap-14 py-16 min-[800px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      <SkeletonBlock className="aspect-4/3 w-full rounded-none bg-line [clip-path:polygon(0_12%,36%_0,100%_14%,100%_100%,0_100%)]" />
      <div className="flex flex-col gap-4">
        <SkeletonBlock className="h-5.25 w-28 bg-line" />
        <SkeletonBlock className="h-[clamp(31px,3.8vw,42px)] w-4/5 bg-field/40" />
        <div className="flex flex-col">
          {STORY_LINES.map((width, index) => (
            <div key={index} className="flex h-6.75 items-center">
              <SkeletonBlock className={`h-4.5 bg-line ${width}`} />
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* ValuesSection */}
    <div className="border-y border-line bg-snow">
      <div className="wrap flex flex-col gap-7 py-16">
        <div className="flex max-w-180 flex-col gap-2.5">
          <SkeletonBlock className="h-5.25 w-28 bg-line" />
          <SkeletonBlock className="h-[clamp(31px,3.8vw,42px)] w-4/5 bg-field/40" />
        </div>
        <div className="grid border-0 border-t border-solid border-ink min-[600px]:grid-cols-2 min-[1100px]:grid-cols-4">
          {VALUES.map((value) => (
            <div key={value} className="flex flex-col gap-2.5 pt-5.5 pr-6 pb-2">
              <SkeletonBlock className="h-10 w-12 bg-rust/20" />
              <SkeletonBlock className="h-7 w-3/4 bg-field/40" />
              <SkeletonBlock className="h-20 w-full bg-line" />
            </div>
          ))}
        </div>
      </div>
    </div>
  </PageLoading>
);
