import { PageLoading } from "@/components/shared/PageLoading";
import { SkeletonHeading, SkeletonLines } from "@/components/shared/skeleton/SkeletonParts";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

const FACTS = [1, 2, 3, 4, 5] as const;
const BADGES = ["w-52", "w-36", "w-44"] as const;
const MENU_LINKS = [1, 2, 3, 4, 5, 6, 7] as const;
/** A bar on the dark hero: light enough to show on charcoal. */
const ON_DARK = "bg-white/14";

/** The home page's main trek has no breadcrumb; another trek's page has one, and a longer title (two lines). */
const VARIANTS = {
  home: { hasBreadcrumb: false, titleWidths: ["w-3/5"] },
  trek: { hasBreadcrumb: true, titleWidths: ["w-full", "w-2/5"] },
} as const;

type TrekPageSkeletonProps = { variant: keyof typeof VARIANTS };

/**
 * A trek page in outline, part for part at the real sizes (TrekTop inside TrekPageBody): the dark hero with HomeTitle's
 * words, badges and buttons, TrekFacts' white strip along its bottom, the route ridge on snow, the section menu (with
 * the price and "Book on WhatsApp" from desktop width) and the first section's band. `/[slug]` shows the trek variant
 * for a blog post too.
 */
export const TrekPageSkeleton = ({ variant }: TrekPageSkeletonProps) => {
  const { hasBreadcrumb, titleWidths } = VARIANTS[variant];
  return (
    <PageLoading>
      <div className="bg-charcoal">
        <div className="wrap flex flex-col pt-8 md:pt-10">
          {hasBreadcrumb && <SkeletonBlock className={`h-5 w-64 ${ON_DARK}`} />}
          <div className={`flex max-w-215 flex-col ${hasBreadcrumb ? "pt-9 md:pt-12" : "pt-6 md:pt-10"}`}>
            <SkeletonBlock className={`mb-4 h-4 w-56 ${ON_DARK}`} />
            <SkeletonBlock className={`h-4.5 w-80 ${ON_DARK}`} />
            <div className="mt-4 flex flex-col">
              {titleWidths.map((width) => (
                <div key={width} className="flex h-[clamp(36px,3.75vw,63px)] items-center">
                  <SkeletonBlock className={`h-[70%] ${width} ${ON_DARK}`} />
                </div>
              ))}
            </div>
            <div className="mt-4.5 flex max-w-150 flex-col gap-2.5">
              <SkeletonBlock className={`h-5 w-full ${ON_DARK}`} />
              <SkeletonBlock className={`h-5 w-4/5 ${ON_DARK}`} />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {BADGES.map((width) => (
                <SkeletonBlock key={width} className={`h-8 rounded-full ${width} ${ON_DARK}`} />
              ))}
            </div>
            <div className="mt-6.5 flex flex-wrap gap-3">
              <SkeletonBlock className="h-12 w-52 rounded-brand bg-rhodo/60" />
              <SkeletonBlock className={`h-12 w-48 rounded-brand ${ON_DARK}`} />
            </div>
          </div>
          {/* TrekFacts: the white strip along the hero's bottom */}
          <div className="mt-10 grid grid-cols-2 rounded-t-lg bg-white md:mt-12 md:grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
            {FACTS.map((fact) => (
              <div key={fact} className="flex items-start gap-3 px-5 py-4 max-md:px-3.5 max-md:py-3 max-md:last:col-span-2">
                <SkeletonBlock className="size-9 flex-none rounded-brand bg-rhodo-tint max-md:hidden" />
                <div className="flex w-full flex-col gap-2">
                  <SkeletonBlock className="h-3.5 w-3/5 bg-line" />
                  <SkeletonBlock className="h-5 w-4/5 bg-field/60" />
                  <SkeletonBlock className="h-4 w-1/2 bg-line" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RouteRidge */}
      <div className="bg-snow pt-12 pb-10 max-md:pt-9 max-md:pb-8">
        <div className="wrap flex flex-col gap-5">
          <SkeletonHeading />
          <SkeletonBlock className="aspect-[1280/220] w-full rounded-lg bg-line/70" />
        </div>
      </div>

      {/* SectionMenu */}
      <div className="border-b border-line bg-snow">
        <div className="wrap flex items-center justify-between gap-5">
          <div className="flex gap-6 overflow-hidden py-6">
            {MENU_LINKS.map((link) => (
              <SkeletonBlock key={link} className="h-5 w-20 flex-none bg-line" />
            ))}
          </div>
          <div className="hidden flex-none items-center gap-4 border-l border-line py-3 pl-5 lg:flex">
            <div className="flex flex-col items-end gap-1.5">
              <SkeletonBlock className="h-3.5 w-32 bg-line" />
              <SkeletonBlock className="h-5 w-16 bg-field/60" />
            </div>
            <SkeletonBlock className="h-11.5 w-48 rounded-full bg-whatsapp/25" />
          </div>
        </div>
      </div>

      {/* The first section's band */}
      <div className="bg-white py-15 max-md:py-11">
        <div className="wrap flex max-w-200 flex-col gap-5">
          <SkeletonHeading />
          <SkeletonLines count={6} />
        </div>
      </div>
    </PageLoading>
  );
};
