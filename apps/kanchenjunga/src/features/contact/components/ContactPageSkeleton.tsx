import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonDarkTop } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const WAYS = [1, 2, 3] as const;
const FIELDS = [1, 2, 3, 4, 5, 6, 7] as const;
const STEPS = [1, 2, 3] as const;

/**
 * The Contact page in outline (ContactPage): the charcoal top with the hours pill, the three ways over its edge, then the
 * form beside "What happens next".
 */
export const ContactPageSkeleton = () => (
  <PageLoading>
    <SkeletonDarkTop introLines={3} className="pb-38 md:pb-40">
      <SkeletonBlock className="mt-6.5 h-10.5 w-80 max-w-full rounded-full bg-white/15" />
    </SkeletonDarkTop>

    {/* ContactWays */}
    <div className="wrap relative -mt-24 grid gap-5 md:grid-cols-3">
      {WAYS.map((way) => (
        <div key={way} className="flex flex-col gap-3 rounded-lg bg-white p-6 shadow-raised md:p-7">
          <SkeletonBlock className="size-13 rounded-full bg-rhodo-tint" />
          <SkeletonBlock className="mt-1.5 h-4 w-24 bg-line" />
          <SkeletonBlock className="h-7 w-3/4 bg-field/60" />
          <SkeletonBlock className="h-5 w-2/3 bg-line" />
          <SkeletonBlock className="mt-1.5 h-11 w-full rounded-full bg-line" />
        </div>
      ))}
    </div>

    <div className="wrap flex flex-col items-start gap-8 py-14 md:py-15 lg:flex-row lg:gap-12">
      {/* ContactForm */}
      <div className="flex w-full min-w-0 flex-1 flex-col gap-6 rounded-lg border border-line p-5 sm:p-8 lg:p-10">
        <div className="flex flex-col gap-2.5">
          <SkeletonBlock className="h-4.5 w-36 bg-line" />
          <SkeletonBlock className="h-9 w-3/5 bg-field/60 md:h-10.5" />
          <SkeletonBlock className="h-5 w-4/5 bg-line" />
        </div>
        <div className="grid gap-4.5 sm:grid-cols-2">
          {FIELDS.map((field) => (
            <div key={field} className="flex flex-col gap-2">
              <SkeletonBlock className="h-5.5 w-24 bg-line" />
              <SkeletonBlock className="h-12 w-full rounded-brand bg-line" />
            </div>
          ))}
        </div>
        <SkeletonBlock className="h-32.5 w-full rounded-brand bg-line" />
        <SkeletonBlock className="h-13 w-56 rounded-full bg-whatsapp/25" />
      </div>

      {/* NextSteps */}
      <div className="flex w-full flex-col gap-6.5 rounded-lg bg-snow p-6 md:p-8 lg:w-100 lg:flex-none">
        <SkeletonBlock className="h-7 w-1/2 bg-field/60" />
        {STEPS.map((step) => (
          <div key={step} className="flex gap-4.5">
            <SkeletonBlock className="size-11 flex-none rounded-full bg-line" />
            <div className="flex w-full flex-col gap-2">
              <SkeletonBlock className="h-3.5 w-1/3 bg-line" />
              <SkeletonBlock className="h-5 w-3/4 bg-field/60" />
              <SkeletonBlock className="h-12 w-full bg-line" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </PageLoading>
);
