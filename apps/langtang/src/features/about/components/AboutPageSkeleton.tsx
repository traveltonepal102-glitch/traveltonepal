import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const STATS = [1, 2, 3] as const;
const INTRO_LINES = ["w-full", "w-11/12", "w-2/3"] as const;
const STORY_LINES = ["w-full", "w-full", "w-11/12", "w-full", "w-4/5"] as const;
const CARDS = [1, 2, 3, 4] as const;

/**
 * The About page in outline, at its real sizes: AboutHero on night (breadcrumb, eyebrow, a two-line title, the intro and
 * the numbers beside the photo), the tail stripe, then StorySection (photo beside the eyebrow, heading and story) and
 * the four promise cards.
 */
export const AboutPageSkeleton = () => (
  <PageLoading>
    {/* AboutHero */}
    <div className="bg-night">
      <div className="wrap flex flex-wrap items-center gap-10 py-[clamp(48px,7vw,88px)]">
        <div className="flex flex-[1_1_480px] flex-col gap-4.5">
          <SkeletonBlock className="h-5.5 w-36 bg-white/15" />
          <SkeletonBlock className="h-4.5 w-44 bg-white/15" />
          <div className="flex flex-col gap-1">
            <SkeletonBlock className="h-[clamp(41px,5.5vw,70px)] w-11/12 bg-white/25" />
            <SkeletonBlock className="h-[clamp(41px,5.5vw,70px)] w-1/2 bg-white/25" />
          </div>
          <div className="flex max-w-140 flex-col">
            {INTRO_LINES.map((width) => (
              <div key={width} className="flex h-7.75 items-center">
                <SkeletonBlock className={`h-5 bg-white/15 ${width}`} />
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-7 pt-2">
            {STATS.map((stat) => (
              <div key={stat} className="flex flex-col gap-1.5">
                <SkeletonBlock className="h-10 w-20 bg-panda/40" />
                <SkeletonBlock className="h-4 w-28 bg-white/15" />
              </div>
            ))}
          </div>
        </div>
        <SkeletonBlock className="aspect-5/4 flex-[1_1_460px] rounded-lg bg-white/10" />
      </div>
    </div>
    <div aria-hidden="true" className="tail-stripe" />

    {/* StorySection */}
    <div className="wrap flex flex-wrap items-center gap-12 py-[clamp(56px,8vw,96px)]">
      <SkeletonBlock className="aspect-4/5 w-full flex-[0_1_380px] rounded-lg bg-line" />
      <div className="flex flex-[1_1_460px] flex-col gap-4.5">
        <SkeletonBlock className="h-4.5 w-28 bg-line" />
        <SkeletonBlock className="h-[clamp(31px,3.5vw,44px)] w-4/5 bg-field/60" />
        <div className="flex flex-col">
          {STORY_LINES.map((width, index) => (
            <div key={index} className="flex h-7 items-center">
              <SkeletonBlock className={`h-4.5 bg-line ${width}`} />
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* PromisesSection */}
    <div className="border-y border-line bg-snow py-[clamp(56px,8vw,96px)]">
      <div className="wrap flex flex-col gap-7">
        <div className="flex flex-col gap-3">
          <SkeletonBlock className="h-4.5 w-52 bg-line" />
          <SkeletonBlock className="h-[clamp(31px,3.5vw,44px)] w-3/5 max-w-140 bg-field/60" />
        </div>
        <div className="grid gap-4 sm:grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))]">
          {CARDS.map((card) => (
            <SkeletonBlock key={card} className={`h-60 rounded-lg ${card === 1 ? "bg-night/80" : card === 4 ? "bg-panda/40" : "bg-line"}`} />
          ))}
        </div>
      </div>
    </div>
  </PageLoading>
);
