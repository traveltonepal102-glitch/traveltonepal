import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonLines, SkeletonTitle } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const TABS = ["w-11", "w-24", "w-26", "w-20"] as const;
const ON_THIS_PAGE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;
const SECTIONS = [2, 4, 3] as const;
const CHOICES = [1, 2, 3] as const;

/** The text's sections: a heading (24px on 1.3) and its lines (17px on 1.75), 36px apart. */
const SkeletonSections = () => (
  <div className="flex flex-col gap-9">
    {SECTIONS.map((lines, section) => (
      <div key={section} className="flex flex-col gap-4">
        <div className="flex h-8 items-center">
          <SkeletonBlock className="h-5 w-1/2 bg-control/70" />
        </div>
        <SkeletonLines count={lines} />
      </div>
    ))}
  </div>
);

/** "Your choices" on Cookie settings: three rows with their switches, the buttons and the status line. */
const SkeletonChoices = () => (
  <div className="card mb-8 px-6 pt-2 pb-5.5">
    <div className="flex h-7 items-center pt-4.5">
      <SkeletonBlock className="h-4.5 w-36 bg-control/70" />
    </div>
    <div className="mt-6">
      {CHOICES.map((row) => (
        <div key={row} className="flex items-center gap-4 border-0 border-b border-solid border-rule-soft py-4 last:border-b-0">
          <div className="flex flex-1 flex-col gap-2">
            <SkeletonBlock className="h-4 w-32 bg-control/70" />
            <SkeletonBlock className="h-3.5 w-11/12 bg-rule" />
          </div>
          <SkeletonBlock className="h-7 w-12.5 flex-none rounded-full bg-rule" />
        </div>
      ))}
    </div>
    <div className="mt-3 flex flex-wrap gap-2.5">
      <SkeletonBlock className="h-11.5 w-40 rounded-full bg-forest/25" />
      <SkeletonBlock className="h-11.5 w-28 rounded-full bg-rule" />
      <SkeletonBlock className="h-11.5 w-28 rounded-full bg-rule" />
    </div>
    <div className="mt-2.5 h-5.5" />
  </div>
);

/**
 * A legal page in outline (Terms, Privacy, Impressum, Cookie settings: LegalPage; design: V2Terms, V2Cookies): the paper
 * banner (breadcrumb, title, intro, "Last updated" and the tabs on its lower edge), then "On this page" beside the
 * numbered text, or on Cookie settings (`page` "choices") the choices card above the text.
 */
export const LegalPageSkeleton = ({ page = "text" }: { page?: "text" | "choices" }) => (
  <PageLoading>
    <div className="banner pb-0">
      <div className="wrap">
        <div className="flex h-6 items-center">
          <SkeletonBlock className="h-3 w-44 bg-rule" />
        </div>
        <div className="mt-3.5">
          <SkeletonTitle width="w-3/5 max-w-150" />
        </div>
        <div className="mt-2 max-w-[64ch]">
          <SkeletonLines count={2} />
        </div>
        <SkeletonBlock className="mt-2.5 h-3 w-40 bg-rule" />
        <div className="mt-4.5 flex gap-6 overflow-hidden">
          {TABS.map((width, index) => (
            <div key={width} className={`flex h-11 flex-none items-center border-0 border-b-3 border-solid ${index === (page === "choices" ? 2 : 0) ? "border-forest" : "border-transparent"}`}>
              <SkeletonBlock className={`h-3.5 ${width} bg-rule`} />
            </div>
          ))}
        </div>
      </div>
    </div>

    {page === "choices" ? (
      <div className="wrap pt-8 pb-14">
        <div className="max-w-205">
          <SkeletonChoices />
          <SkeletonSections />
        </div>
      </div>
    ) : (
      <div className="wrap grid items-start gap-x-12 gap-y-8 pt-8 pb-14 lg:grid-cols-[260px_minmax(0,1fr)]">
        <div className="flex flex-col">
          <SkeletonBlock className="mx-3 mb-2 h-3 w-28 bg-rule" />
          {ON_THIS_PAGE.map((row) => (
            <div key={row} className={`flex h-11 items-center border-0 border-l-2 border-solid border-rule px-3 ${row > 4 ? "max-lg:hidden" : ""}`}>
              <SkeletonBlock className="h-3.5 w-4/5 bg-rule" />
            </div>
          ))}
        </div>
        <div className="max-w-190 min-w-0">
          <SkeletonSections />
        </div>
      </div>
    )}
  </PageLoading>
);
