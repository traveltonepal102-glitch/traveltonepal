import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const TITLE_LINES = ["w-4/5", "w-1/2"] as const;
const INTRO_LINES = ["w-full", "w-2/3"] as const;
const WAYS = [1, 2, 3] as const;
const FIELDS = [1, 2, 3, 4, 5, 6] as const;
const TOPICS = ["w-48", "w-36", "w-32", "w-36"] as const;

/**
 * The Contact page in outline, at its real sizes: the charcoal top (label, a two-line title, the intro) and the slab
 * band, the three ways to reach us, then the enquiry card beside the office and time cards (the cards first below 1100px).
 */
export const ContactPageSkeleton = () => (
  <PageLoading>
    <div className="bg-night">
      <div className="wrap flex flex-col gap-4 pt-[clamp(40px,6vw,72px)] pb-[clamp(36px,5vw,56px)]">
        <SkeletonBlock className="h-5.25 w-24 bg-white/15" />
        <div className="flex max-w-215 flex-col">
          {TITLE_LINES.map((width) => (
            <div key={width} className="flex h-[calc(clamp(36px,5vw,56px)*1.06)] items-center">
              <SkeletonBlock className={`h-[80%] bg-white/25 ${width}`} />
            </div>
          ))}
        </div>
        <div className="flex max-w-155 flex-col">
          {INTRO_LINES.map((width) => (
            <div key={width} className="flex h-7.5 items-center">
              <SkeletonBlock className={`h-5 bg-white/15 ${width}`} />
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="slab h-10" />
    </div>

    <div className="wrap flex flex-col gap-8 pt-10 pb-20">
      {/* ContactWays */}
      <div className="grid gap-4 min-[800px]:grid-cols-3">
        {WAYS.map((way) => (
          <SkeletonBlock key={way} className="h-39.5 rounded-md border border-solid border-line bg-snow" />
        ))}
      </div>

      <div className="flex flex-wrap items-start gap-8">
        {/* ContactForm in its card */}
        <div className="card grid min-w-0 flex-[999_1_560px] gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2 pb-1 sm:col-span-2">
            <SkeletonBlock className="h-5.25 w-24 bg-line" />
            <SkeletonBlock className="h-[clamp(30px,3.45vw,39px)] w-3/5 bg-field/40" />
          </div>
          {FIELDS.map((field) => (
            <div key={field} className="flex flex-col gap-1.5">
              <SkeletonBlock className="h-5 w-32 bg-line" />
              <SkeletonBlock className="h-12.5 w-full rounded-sm bg-line" />
            </div>
          ))}
          <div className="flex flex-wrap gap-2 sm:col-span-2">
            {TOPICS.map((width) => (
              <SkeletonBlock key={width} className={`h-11 rounded-full bg-line ${width}`} />
            ))}
          </div>
          <SkeletonBlock className="h-40 w-full rounded-sm bg-line sm:col-span-2" />
          <SkeletonBlock className="h-12.5 w-52 bg-rust/25" />
        </div>

        {/* ContactAside */}
        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-4 max-[1099px]:order-first min-[1100px]:max-w-95">
          <SkeletonBlock className="h-60 rounded-md bg-line" />
          <SkeletonBlock className="h-72 rounded-md bg-mist" />
        </div>
      </div>
    </div>
  </PageLoading>
);
