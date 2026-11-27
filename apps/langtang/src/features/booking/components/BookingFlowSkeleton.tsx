import { SkeletonLines } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const STEPS = [1, 2, 3] as const;

/**
 * The booking steps in outline (BookingFlow at step 1, its real sizes): "Back to the trek", the title, the stepper, the
 * step card with its fields and the summary beside it. The page's loading.tsx and the wait for the link's choices both show it.
 */
export const BookingFlowSkeleton = () => (
  <div className="flex flex-col gap-6">
    <div className="flex h-11 items-center">
      <SkeletonBlock className="h-4 w-36 bg-line" />
    </div>
    <div className="flex h-[clamp(34px,4.2vw,50px)] items-center">
      <SkeletonBlock className="h-[70%] w-3/5 bg-field/60" />
    </div>
    <div className="grid grid-cols-3 gap-2">
      {STEPS.map((step) => (
        <div key={step} className="flex flex-col gap-2">
          <SkeletonBlock className={`h-1.5 rounded-full ${step === 1 ? "bg-panda/40" : "bg-line"}`} />
          <div className="flex items-center gap-2.5">
            <SkeletonBlock className="size-8 flex-none rounded-full bg-line" />
            <SkeletonBlock className="h-4 w-24 bg-line max-[599px]:hidden" />
          </div>
        </div>
      ))}
    </div>
    <div className="flex flex-wrap items-start gap-8">
      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5 rounded-lg border border-solid border-line bg-snow p-[clamp(20px,3vw,32px)]">
        <SkeletonBlock className="h-7 w-40 bg-field/60" />
        <div className="flex flex-col gap-1.5">
          <SkeletonBlock className="h-4 w-24 bg-line" />
          <SkeletonBlock className="h-12 w-full max-w-70 rounded-sm bg-paper" />
          <SkeletonBlock className="h-4 w-56 bg-line" />
        </div>
        <div className="flex flex-col gap-2">
          <SkeletonBlock className="h-4 w-36 bg-line" />
          <SkeletonBlock className="h-12 w-40 rounded-full bg-paper" />
        </div>
        <SkeletonBlock className="h-20 w-full bg-paper" />
        <div className="flex justify-end">
          <SkeletonBlock className="h-13.5 w-56 bg-tint" />
        </div>
      </div>
      <div className="flex flex-[1_1_320px] flex-col gap-3.5">
        <div className="overflow-hidden rounded-lg border border-solid border-line bg-snow">
          <SkeletonBlock className="h-35 w-full rounded-none bg-line" />
          <div className="flex flex-col gap-2.5 px-5 py-4.5">
            <SkeletonBlock className="h-6 w-3/4 bg-field/60" />
            <SkeletonLines count={3} />
          </div>
        </div>
        <SkeletonBlock className="h-28 w-full rounded-lg bg-mist" />
      </div>
    </div>
  </div>
);
