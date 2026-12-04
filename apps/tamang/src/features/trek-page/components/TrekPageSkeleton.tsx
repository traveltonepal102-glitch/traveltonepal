import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

import { HeroCardSkeleton } from "./HeroCardSkeleton";

const INTRO = ["w-full", "w-11/12", "w-2/3"] as const;
const STOPS = [1, 2, 3, 4, 5] as const;
const FACTS = [1, 2, 3, 4, 5, 6] as const;
const TABS = ["w-20", "w-22", "w-18", "w-10", "w-12", "w-24", "w-18", "w-10"] as const;

/** The home page's H1 runs to three lines beside the photo ("Walk the Tamang villages, stay with local families"); another trek's headline to two. */
const VARIANTS = {
  home: { titleWidths: ["w-full", "w-11/12", "w-3/5"] },
  trek: { titleWidths: ["w-full", "w-1/2"] },
} as const;

type TrekPageSkeletonProps = { variant: keyof typeof VARIANTS };

/**
 * A trek page in outline, part for part at the real sizes (TrekTop, VillageRouteStrip, SectionTabs, then TrekPageBody's
 * two columns): the charcoal hero with its label, H1, intro, buttons and the slanted photo over the slab band, the
 * white route strip, the cream tabs bar, then the overview (label, heading, introduction, the six facts) beside the price
 * card. `/[slug]` shows
 * the trek variant for a travel guide too.
 */
export const TrekPageSkeleton = ({ variant }: TrekPageSkeletonProps) => (
  <PageLoading>
    <div className="bg-night">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-14 py-[clamp(40px,6vw,72px)] min-[800px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="flex flex-col gap-5.5">
          <SkeletonBlock className="h-5 w-64 bg-white/15" />
          <div className="flex flex-col">
            {VARIANTS[variant].titleWidths.map((width) => (
              <div key={width} className="flex h-[clamp(38px,5.3vw,61.5px)] items-center">
                <SkeletonBlock className={`h-[78%] bg-white/25 ${width}`} />
              </div>
            ))}
          </div>
          <div className="flex max-w-140 flex-col">
            {INTRO.map((width) => (
              <div key={width} className="flex h-[30.4px] items-center">
                <SkeletonBlock className={`h-4.5 bg-white/15 ${width}`} />
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <SkeletonBlock className="h-12.5 w-36 bg-white/25" />
            <SkeletonBlock className="h-12.5 w-40 bg-white/15" />
          </div>
        </div>
        <SkeletonBlock className="aspect-4/5 w-full justify-self-center rounded-none bg-white/10 [clip-path:polygon(0_16%,36%_0,100%_19%,100%_100%,0_100%)] max-[799px]:max-w-105" />
      </div>
      <div className="slab h-14" />
    </div>
    <div className="border-0 border-b border-solid border-line bg-snow">
      <div className="wrap flex gap-14 overflow-hidden py-5.5">
        {STOPS.map((stop) => (
          <div key={stop} className="flex flex-none flex-col gap-1.5">
            <SkeletonBlock className="h-4.5 w-24 bg-line" />
            <SkeletonBlock className="h-3.5 w-14 bg-sand" />
          </div>
        ))}
      </div>
    </div>
    <div className="border-0 border-b border-solid border-line bg-paper">
      <div className="wrap flex h-12.25 items-center gap-7 overflow-hidden">
        {TABS.map((width, index) => (
          <SkeletonBlock key={index} className={`h-3.5 flex-none bg-line ${width}`} />
        ))}
      </div>
    </div>
    <div className="wrap flex flex-wrap items-start gap-8 pt-9 pb-20">
      <div className="flex min-w-0 flex-[999_1_600px] flex-col gap-4.5">
        <SkeletonBlock className="h-5 w-28 bg-sand" />
        <SkeletonBlock className="h-10 w-96 max-w-full bg-line" />
        <div className="flex flex-col">
          {INTRO.map((width) => (
            <div key={width} className="flex h-[27px] items-center">
              <SkeletonBlock className={`h-4 bg-line ${width}`} />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-px overflow-hidden rounded-md border border-solid border-line bg-line max-[799px]:grid-cols-1">
          {FACTS.map((fact) => (
            <div key={fact} className="flex flex-col gap-1.5 bg-snow px-5 py-4.5">
              <SkeletonBlock className="h-3.5 w-20 bg-sand" />
              <SkeletonBlock className="h-5 w-36 bg-line" />
            </div>
          ))}
        </div>
      </div>
      <HeroCardSkeleton />
    </div>
  </PageLoading>
);
