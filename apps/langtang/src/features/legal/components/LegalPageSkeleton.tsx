import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonLines } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

import { LegalStripe } from "./LegalStripe";

const PILLS = [1, 2, 3, 4] as const;
const ON_THIS_PAGE = [1, 2, 3, 4, 5, 6, 7, 8] as const;
const SECTIONS = [1, 2, 3, 4] as const;

/**
 * A legal page in outline (Terms, Privacy, Cookies, Impressum: LegalPage): the night top band (eyebrow, two-line title,
 * intro, the pills) and the tail stripe, then "On this page" and the question card beside the numbered sections, each
 * heading in its own column on wide screens.
 */
export const LegalPageSkeleton = () => (
  <PageLoading>
    <div className="bg-night">
      <div className="wrap flex max-w-[1180px]! flex-col gap-3.5 pt-[clamp(48px,7vw,88px)] pb-[clamp(40px,6vw,72px)]">
        <div className="flex h-4.5 items-center">
          <SkeletonBlock className="h-3 w-64 bg-white/25" />
        </div>
        <div className="flex max-w-190 flex-col">
          <div className="flex h-[clamp(37px,5.2vw,60px)] items-center">
            <SkeletonBlock className="h-[70%] w-full bg-white/25" />
          </div>
          <div className="flex h-[clamp(37px,5.2vw,60px)] items-center">
            <SkeletonBlock className="h-[70%] w-2/5 bg-white/25" />
          </div>
        </div>
        <div className="max-w-160">
          <SkeletonLines count={2} tone="dark" size="lead" />
        </div>
        <div className="mt-1.5 flex flex-wrap gap-2">
          {PILLS.map((pill) => (
            <SkeletonBlock key={pill} className={`h-11 w-28 rounded-full ${pill === 1 ? "bg-panda/60" : "bg-white/15"}`} />
          ))}
        </div>
      </div>
      <LegalStripe />
    </div>

    <div className="wrap flex max-w-[1180px]! flex-wrap items-start gap-10 pt-12 pb-22">
      <div className="flex flex-[1_1_240px] flex-col gap-4">
        <div className="flex flex-col gap-2 rounded-lg border border-solid border-line bg-snow p-5">
          <SkeletonBlock className="mb-2 h-3 w-28 bg-line" />
          {ON_THIS_PAGE.map((row) => (
            <SkeletonBlock key={row} className={`h-8 w-full rounded-sm ${row === 1 ? "bg-tint" : "bg-line/60"}`} />
          ))}
        </div>
        <SkeletonBlock className="h-32 w-full rounded-lg bg-mist" />
      </div>
      <div className="flex min-w-0 flex-[999_1_600px] flex-col border-0 border-t border-solid border-line">
        {SECTIONS.map((section) => (
          <div key={section} className="flex flex-wrap gap-x-8 gap-y-2 border-0 border-b border-solid border-line py-5.5">
            <div className="flex h-6 flex-[1_1_200px] items-center">
              <SkeletonBlock className="h-5 w-3/4 bg-field/60" />
            </div>
            <div className="min-w-0 flex-[999_1_380px]">
              <SkeletonLines count={section === 1 ? 2 : 3} />
            </div>
          </div>
        ))}
      </div>
    </div>
  </PageLoading>
);
