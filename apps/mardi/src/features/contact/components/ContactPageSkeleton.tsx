import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonPageTop } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const FIELDS = [1, 2, 3, 4, 5, 6, 7] as const;
const CARDS = [3, 4, 2] as const;

/** The Contact page in outline (design: V2Contact): the paper banner, then the form card beside the three cards that stay in view. */
export const ContactPageSkeleton = () => (
  <PageLoading>
    <SkeletonPageTop introLines={3} />
    <div className="wrap grid items-start gap-8 pt-7 pb-12 lg:grid-cols-[minmax(0,1fr)_380px]">
      {/* ContactForm */}
      <div className="card px-7 py-6.5 max-sm:px-5">
        <SkeletonBlock className="h-5 w-64 bg-control/70" />
        <div className="mt-4.5 grid gap-4 sm:grid-cols-2">
          {FIELDS.map((field) => (
            <div key={field} className="flex flex-col gap-1.5">
              <div className="flex h-4.5 items-center">
                <SkeletonBlock className="h-3 w-28 bg-rule" />
              </div>
              <SkeletonBlock className="h-11.5 w-full rounded-[10px] bg-rule" />
            </div>
          ))}
        </div>
        <SkeletonBlock className="mt-4 h-32.5 w-full rounded-[10px] bg-rule" />
        <div className="mt-4.5 flex flex-wrap gap-2.5">
          <SkeletonBlock className="h-11.5 w-48 rounded-full bg-whatsapp/25" />
          <SkeletonBlock className="h-11.5 w-36 rounded-full bg-forest/25" />
        </div>
        <SkeletonBlock className="mt-3 h-3 w-4/5 bg-rule" />
      </div>

      {/* ContactHelp, OfficeHoursCard, OfficeCard */}
      <div className="flex flex-col gap-3.5">
        {CARDS.map((lines, index) => (
          <div key={index} className="card flex flex-col gap-3 px-5 py-4.5">
            <SkeletonBlock className="h-3 w-32 bg-rule" />
            {Array.from({ length: lines }, (_, line) => (
              <SkeletonBlock key={line} className={`h-4 ${line === 0 ? "w-3/4 bg-control/70" : "w-full bg-rule"}`} />
            ))}
          </div>
        ))}
      </div>
    </div>
  </PageLoading>
);
