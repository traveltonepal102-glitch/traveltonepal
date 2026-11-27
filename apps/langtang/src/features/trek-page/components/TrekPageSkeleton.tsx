import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonHeading, SkeletonLines } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

import { HeroCardSkeleton } from "./HeroCardSkeleton";

const FACTS = [1, 2, 3, 4, 5] as const;
const HIGHLIGHTS = [1, 2, 3, 4] as const;

/** The home page's H1 runs to two lines ("Langtang Valley Trek in 8 days"); another trek's headline to three, after its breadcrumb. */
const VARIANTS = {
  home: { hasBreadcrumb: false, titleWidths: ["w-full", "w-3/5"] },
  trek: { hasBreadcrumb: true, titleWidths: ["w-full", "w-11/12", "w-2/5"] },
} as const;

type TrekPageSkeletonProps = { variant: keyof typeof VARIANTS };

/**
 * A trek page in outline, part for part at the real sizes (TrekHero, then the first bands of TrekSections): the night
 * hero with its words, buttons and price card, the key facts across its foot and the tail stripe, then the overview
 * with its photo and the highlight cards. `/[slug]` shows the trek variant for a travel guide too.
 */
export const TrekPageSkeleton = ({ variant }: TrekPageSkeletonProps) => {
  const { hasBreadcrumb, titleWidths } = VARIANTS[variant];
  return (
    <PageLoading>
      <div className="bg-night">
        <div className="wrap flex flex-wrap items-end justify-between gap-10 pt-[clamp(40px,9vw,120px)] pb-12">
          <div className="flex max-w-160 flex-[1_1_480px] flex-col gap-5">
            {hasBreadcrumb && <SkeletonBlock className="h-5 w-64 bg-white/15" />}
            <SkeletonBlock className="h-4.5 w-56 bg-white/15" />
            {/* The H1 at its real line height (42–72px on 0.98), then the intro's three lines (19px on 1.6). */}
            <div className="flex flex-col">
              {titleWidths.map((width) => (
                <div key={width} className="flex h-[clamp(41px,5.5vw,70.6px)] items-center">
                  <SkeletonBlock className={`h-[78%] bg-white/25 ${width}`} />
                </div>
              ))}
            </div>
            <div className="max-w-130">
              <SkeletonLines count={3} tone="dark" size="lead" />
            </div>
            <div className="flex gap-3">
              <SkeletonBlock className="h-12 w-46 bg-panda/40" />
              <SkeletonBlock className="h-12 w-34 bg-white/15" />
            </div>
          </div>
          <HeroCardSkeleton />
        </div>
        <div className="border-t border-solid border-white/14">
          <div className="wrap grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-x-4">
            {FACTS.map((fact) => (
              <div key={fact} className="flex flex-col gap-1.5 py-4">
                <SkeletonBlock className="h-3.5 w-20 bg-white/15" />
                <SkeletonBlock className="h-5.5 w-28 bg-white/25" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="tail-stripe" />
      <div className="bg-paper py-[clamp(56px,8vw,96px)]">
        <div className="wrap flex flex-col gap-[clamp(56px,8vw,96px)]">
          <div className="flex flex-wrap items-center gap-12">
            <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-4.5">
              <SkeletonHeading />
              <SkeletonLines count={6} size="lead" />
            </div>
            <SkeletonBlock className="aspect-4/3 min-w-0 flex-[1_1_440px] rounded-lg bg-sand" />
          </div>
          <div className="flex flex-col gap-7">
            <SkeletonHeading />
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4">
              {HIGHLIGHTS.map((card) => (
                <SkeletonBlock key={card} className="min-h-85 rounded-lg bg-night/10" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageLoading>
  );
};
