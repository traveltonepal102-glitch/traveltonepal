import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonLines, SkeletonTitle } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const TAB_WIDTHS = ["w-32", "w-20", "w-34", "w-28"] as const;
const ON_THIS_PAGE = [1, 2, 3, 4, 5, 6, 7, 8] as const;
const SECTIONS = [2, 4, 3] as const;

/**
 * A legal page in outline (Terms, Privacy, Cookie settings, Impressum: LegalPage): LegalHeader on snow (breadcrumb,
 * "Legal", the title, a two-line intro, "Last updated" and the four tabs), then the numbered sections with their big
 * numbers in the margin beside the aside ("On this page" and the questions box).
 */
export const LegalPageSkeleton = () => (
  <PageLoading>
    {/* LegalHeader */}
    <div className="border-0 border-b border-solid border-line bg-snow">
      <div className="wrap pt-8 pb-10 md:pt-10">
        <SkeletonBlock className="h-5.5 w-56 bg-line" />
        <SkeletonBlock className="mt-8 h-4.5 w-24 bg-rhodo-tint md:mt-10" />
        <div className="mt-4">
          <SkeletonTitle width="w-4/5 max-w-180" />
        </div>
        <div className="mt-4 max-w-180">
          <SkeletonLines count={2} size="lead" />
        </div>
        <SkeletonBlock className="mt-5 h-9.5 w-52 rounded-full bg-white" />
        <div className="mt-9 flex flex-wrap gap-1.5">
          {TAB_WIDTHS.map((width) => (
            <SkeletonBlock key={width} className={`h-11 ${width} rounded-full bg-line`} />
          ))}
        </div>
      </div>
    </div>

    <div className="wrap grid items-start gap-x-14 gap-y-10 pt-10 pb-11 md:pt-14 md:pb-16 lg:grid-cols-[minmax(0,1fr)_300px]">
      {/* The numbered sections */}
      <div className="flex max-w-215 min-w-0 flex-col">
        {SECTIONS.map((lines, index) => (
          <div key={index} className="flex flex-col gap-2 border-0 border-t border-solid border-line py-8 sm:flex-row sm:gap-7">
            <SkeletonBlock className="h-8.5 w-12 flex-none bg-rhodo-tint sm:w-16" />
            <div className="flex flex-1 flex-col gap-4">
              <SkeletonBlock className="h-8 w-2/5 bg-field/60" />
              <SkeletonLines count={lines} />
            </div>
          </div>
        ))}
      </div>

      {/* LegalSidebar */}
      <div className="flex flex-col gap-4">
        <div className="hidden flex-col gap-3 lg:flex">
          <SkeletonBlock className="h-4.5 w-28 bg-line" />
          <div className="flex flex-col border-0 border-l-2 border-solid border-line">
            {ON_THIS_PAGE.map((row) => (
              <div key={row} className="flex h-10 items-center px-3">
                <SkeletonBlock className="h-3.5 w-4/5 bg-line" />
              </div>
            ))}
          </div>
        </div>
        <SkeletonBlock className="h-36 w-full rounded-lg bg-snow" />
      </div>
    </div>
  </PageLoading>
);
