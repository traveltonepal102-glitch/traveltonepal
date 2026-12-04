import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonLines } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const PILLS = [1, 2, 3, 4] as const;
const ON_THIS_PAGE = [1, 2, 3, 4, 5, 6, 7, 8] as const;
const SECTIONS = [1, 2, 3, 4] as const;

/**
 * A legal page in outline (Terms, Privacy, Cookies, Impressum: LegalPage): the charcoal top ("Legal", a one-line title,
 * the intro, the pills) and the slab band, then "On this page" and the question box beside the numbered sections.
 */
export const LegalPageSkeleton = () => (
  <PageLoading>
    <div className="bg-night">
      <div className="wrap flex flex-col gap-3.5 pt-[clamp(40px,6vw,68px)] pb-7">
        <div className="flex h-5.25 items-center">
          <SkeletonBlock className="h-3 w-20 bg-white/25" />
        </div>
        <div className="flex h-[clamp(36.7px,4.97vw,56.2px)] max-w-205 items-center">
          <SkeletonBlock className="h-[80%] w-3/5 bg-white/25" />
        </div>
        <div className="max-w-160">
          <SkeletonLines count={2} tone="dark" size="lead" />
        </div>
        <div className="flex flex-wrap gap-2 pt-2.5">
          {PILLS.map((pill) => (
            <SkeletonBlock key={pill} className={`h-11 w-28 rounded-full ${pill === 1 ? "bg-paper/70" : "bg-white/15"}`} />
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="slab h-10" />
    </div>

    <div className="wrap flex flex-wrap items-start gap-10 pt-11 pb-20">
      <div className="flex max-w-75 flex-[1_1_240px] flex-col gap-4 max-[1099px]:max-w-none">
        <div className="flex flex-col gap-1 rounded-md border border-solid border-line bg-snow px-5 py-4.5">
          <SkeletonBlock className="mb-2 h-3 w-28 bg-line" />
          {ON_THIS_PAGE.map((row) => (
            <SkeletonBlock key={row} className={`h-9 w-full rounded-sm ${row === 1 ? "bg-tint" : "bg-line/60"}`} />
          ))}
        </div>
        <SkeletonBlock className="h-36 w-full bg-sand" />
      </div>
      <div className="flex min-w-0 flex-[999_1_600px] flex-col gap-2">
        {SECTIONS.map((section) => (
          <div key={section} className="flex flex-wrap gap-x-8 gap-y-2 border-0 border-t border-solid border-line py-6.5">
            <div className="flex h-7 flex-[1_1_220px] items-center gap-3.5">
              <SkeletonBlock className="h-5 w-7 bg-rust/30" />
              <SkeletonBlock className="h-5 w-3/5 bg-field/60" />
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
