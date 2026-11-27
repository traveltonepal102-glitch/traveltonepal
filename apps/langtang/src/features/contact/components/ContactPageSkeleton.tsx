import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const INTRO_LINES = ["w-full", "w-11/12", "w-1/2"] as const;
const FIELDS = [1, 2, 3, 4] as const;
const TOPICS = ["w-44", "w-32", "w-36", "w-32", "w-36"] as const;

/**
 * The Contact page in outline, at its real sizes: the top (breadcrumb, eyebrow, title, intro) beside the Kathmandu
 * clock, the three ways to reach us (WhatsApp on panda orange), then the form beside the office hours card.
 */
export const ContactPageSkeleton = () => (
  <PageLoading>
    <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-8 pt-[clamp(40px,6vw,72px)] pb-[clamp(32px,5vw,48px)]">
      <div className="flex flex-[1_1_520px] flex-col gap-4">
        <SkeletonBlock className="h-5.5 w-32 bg-line" />
        <SkeletonBlock className="h-4.5 w-20 bg-line" />
        <SkeletonBlock className="h-[clamp(38px,4.8vw,60px)] w-4/5 max-w-170 bg-field/60" />
        <div className="flex max-w-140 flex-col">
          {INTRO_LINES.map((width) => (
            <div key={width} className="flex h-7 items-center">
              <SkeletonBlock className={`h-4.5 bg-line ${width}`} />
            </div>
          ))}
        </div>
      </div>
      <SkeletonBlock className="h-28 flex-[0_1_340px] rounded-lg bg-night/80" />
    </div>

    {/* ContactWays */}
    <div className="wrap grid gap-4 pb-[clamp(40px,6vw,64px)] sm:grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))]">
      <SkeletonBlock className="h-66 rounded-lg bg-panda/40" />
      <SkeletonBlock className="h-66 rounded-lg bg-line" />
      <SkeletonBlock className="h-66 rounded-lg bg-line" />
    </div>

    {/* ContactForm beside ContactAside */}
    <div className="border-y border-line bg-snow py-[clamp(48px,7vw,80px)]">
      <div className="wrap flex flex-wrap items-start gap-10">
        <div className="grid min-w-0 flex-[999_1_560px] gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2 sm:col-span-2">
            <SkeletonBlock className="h-[clamp(31px,3.5vw,44px)] w-1/2 bg-field/60" />
            <SkeletonBlock className="h-5 w-3/4 bg-line" />
          </div>
          {FIELDS.map((field) => (
            <div key={field} className="flex flex-col gap-1.5">
              <SkeletonBlock className="h-4 w-24 bg-line" />
              <SkeletonBlock className="h-12 w-full rounded-sm bg-line" />
            </div>
          ))}
          <div className="flex flex-wrap gap-2 sm:col-span-2">
            {TOPICS.map((width, index) => (
              <SkeletonBlock key={index} className={`h-11 rounded-full bg-line ${width}`} />
            ))}
          </div>
          <SkeletonBlock className="h-36 w-full rounded-sm bg-line sm:col-span-2" />
          <SkeletonBlock className="h-13.5 w-56 bg-rust/25" />
        </div>
        <div className="flex flex-[1_1_320px] flex-col gap-4">
          <SkeletonBlock className="h-64 rounded-lg bg-mist" />
          <SkeletonBlock className="h-24 rounded-lg bg-fur/70" />
        </div>
      </div>
    </div>
  </PageLoading>
);
