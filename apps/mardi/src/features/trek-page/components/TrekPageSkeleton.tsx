import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonHeading, SkeletonLines, SkeletonTitle } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

import { BookingCardSkeleton } from "./BookingCardSkeleton";

const FACTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

/** The mosaic's tiles (HomeGallery, four photos): two small stacked, the large one and the tall one; up to 1000px the large one over two small. */
const TILES = [
  "col-start-2 row-span-2 row-start-1 max-[1000px]:col-span-2 max-[1000px]:col-start-1 max-[1000px]:row-span-1",
  "col-start-1 row-start-1 max-[1000px]:row-start-2",
  "col-start-1 row-start-2 max-[1000px]:col-start-2",
  "col-start-3 row-span-2 row-start-1 max-[1000px]:hidden",
] as const;

/**
 * The home page's heading and a trek's headline run to two lines on a laptop (three or four on a phone); the home
 * page's intro to two lines beside the booking card, a trek's one-sentence summary to one.
 */
const VARIANTS = {
  home: { hasBreadcrumb: false, introLines: 2 },
  trek: { hasBreadcrumb: true, introLines: 1 },
} as const;

type TrekPageSkeletonProps = { variant: keyof typeof VARIANTS };

/**
 * A trek page in outline, part for part at the real sizes (TrekPageBody): the breadcrumb, the photo mosaic, the title
 * row with its chips and buttons, then the intro line, the facts table and the overview's heading beside the booking
 * card (on a phone the card first). `/[slug]` shows the trek variant for a blog post too.
 */
export const TrekPageSkeleton = ({ variant }: TrekPageSkeletonProps) => {
  const { hasBreadcrumb, introLines } = VARIANTS[variant];
  return (
    <PageLoading>
      <div className="wrap pt-4">
        {hasBreadcrumb && (
          <div className="flex h-6 items-center">
            <SkeletonBlock className="h-3.5 w-52 bg-rule" />
          </div>
        )}
        <div className="mt-3.5 grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)] grid-rows-[180px_180px] gap-1.5 overflow-hidden rounded-[10px] max-[1000px]:grid-cols-2 max-[1000px]:grid-rows-[260px_150px]">
          {TILES.map((placement) => (
            <SkeletonBlock key={placement} className={`rounded-none bg-line ${placement}`} />
          ))}
        </div>
        <div className="mt-5.5 flex flex-wrap items-start justify-between gap-x-6 gap-y-3.5">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col">
            <SkeletonTitle width="w-full max-w-200" />
            <SkeletonTitle width="w-3/5" />
            <div className="min-[641px]:hidden">
              <SkeletonTitle width="w-4/5" />
            </div>
            <div className="mt-2.5 flex gap-2">
              <SkeletonBlock className="h-8.5 w-20 rounded-full border border-solid border-line bg-snow" />
              <SkeletonBlock className="h-8.5 w-26 rounded-full border border-solid border-line bg-snow" />
              <SkeletonBlock className="h-8.5 w-48 rounded-full border border-solid border-line bg-snow" />
            </div>
          </div>
          <SkeletonBlock className="h-10 w-26 rounded-full border-[1.5px] border-solid border-control bg-snow" />
        </div>
      </div>

      <div className="wrap mt-4.5 grid items-start gap-10 min-[1001px]:grid-cols-[minmax(0,1fr)_360px]">
        <BookingCardSkeleton />
        <div className="min-w-0 min-[1001px]:col-start-1 min-[1001px]:row-start-1">
          <SkeletonLines count={introLines} />
          {/* TrekFacts: two columns of 68px rows (one on a phone) */}
          <div className="mt-5.5 grid grid-cols-2 overflow-hidden rounded-[10px] border border-solid border-rule max-[640px]:grid-cols-1">
            {FACTS.map((fact) => (
              <div key={fact} className="flex h-17 items-center gap-3.5 border-0 border-solid border-rule px-4.5 odd:border-r nth-[n+3]:border-t max-[640px]:border-r-0 max-[640px]:nth-2:border-t">
                <SkeletonBlock className="size-10 flex-none rounded-lg bg-tint" />
                <div className="flex w-full flex-col gap-2">
                  <SkeletonBlock className="h-3 w-1/3 bg-rule" />
                  <SkeletonBlock className="h-4 w-2/3 bg-control/70" />
                </div>
              </div>
            ))}
          </div>
          {/* TrekIntro: its heading and the folded text */}
          <div className="pt-10">
            <SkeletonHeading />
            <div className="mt-3">
              <SkeletonLines count={6} />
            </div>
          </div>
        </div>
      </div>
    </PageLoading>
  );
};
