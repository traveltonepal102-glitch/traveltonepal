import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonLines } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

import { HeroCardSkeleton } from "./HeroCardSkeleton";

const FACTS = ["w-44", "w-48", "w-64", "w-72", "w-80"] as const;
const TABS = ["w-20", "w-22", "w-18", "w-22", "w-17", "w-10"] as const;
const THUMBS = [1, 2, 3, 4, 5, 6] as const;

/** The home page's H1 is one line ("Langtang Valley Trek in 8 days"); another trek's headline runs to two. */
const VARIANTS = {
  home: { titleWidths: ["w-3/5"] },
  trek: { titleWidths: ["w-full", "w-2/5"] },
} as const;

type TrekPageSkeletonProps = { variant: keyof typeof VARIANTS };

/**
 * A trek page in outline, part for part at the real sizes (TrekTop, SectionTabs, then TrekPageBody's two columns): the
 * breadcrumb and season pill, the H1 at its line height and the facts row, the white tabs bar with "Book now", then
 * the gallery with its thumbnails and the introduction's card beside the price card. `/[slug]` shows the trek variant
 * for a travel guide too.
 */
export const TrekPageSkeleton = ({ variant }: TrekPageSkeletonProps) => (
  <PageLoading>
    <div className="wrap pt-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SkeletonBlock className="h-5 w-72 bg-line" />
        <SkeletonBlock className="h-8 w-80 rounded-full bg-leaf" />
      </div>
      <div className="mt-5.5 flex flex-col">
        {VARIANTS[variant].titleWidths.map((width) => (
          <div key={width} className="flex h-[clamp(34.5px,4.75vw,49.7px)] items-center">
            <SkeletonBlock className={`h-[78%] bg-line ${width}`} />
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-6.5 gap-y-2.5">
        {FACTS.map((width) => (
          <SkeletonBlock key={width} className={`h-5.25 bg-sand ${width}`} />
        ))}
      </div>
    </div>
    <div className="mt-5.5 border-0 border-y border-solid border-line bg-snow">
      <div className="wrap flex h-14.5 items-center justify-between gap-6">
        <div className="flex gap-6.5 overflow-hidden">
          {TABS.map((width) => (
            <SkeletonBlock key={width} className={`h-3.5 flex-none bg-sand ${width}`} />
          ))}
        </div>
        <SkeletonBlock className="h-10 w-32 flex-none rounded-full bg-panda/40" />
      </div>
    </div>
    <div className="wrap flex flex-wrap items-start gap-7 pt-7 pb-[clamp(56px,8vw,96px)]">
      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
        <div className="flex flex-col gap-2.5">
          <SkeletonBlock className="aspect-[16/8.6] w-full rounded-md bg-night/15 max-sm:aspect-4/3" />
          <div className="grid grid-cols-6 gap-2 max-[799px]:grid-cols-3">
            {THUMBS.map((thumb) => (
              <SkeletonBlock key={thumb} className="aspect-4/3 rounded-[8px] bg-mist" />
            ))}
          </div>
        </div>
        <div className="card flex flex-col gap-4">
          <SkeletonBlock className="h-4 w-28 bg-sand" />
          <SkeletonBlock className="h-7.5 w-3/4 bg-line" />
          <SkeletonLines count={6} />
        </div>
      </div>
      <HeroCardSkeleton />
    </div>
  </PageLoading>
);
