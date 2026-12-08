import type { ReactNode } from "react";

import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

/**
 * Building blocks of the page skeletons (each route's `loading.tsx`), in the website's own colours: line-coloured
 * blocks on light grounds, white ones on rhodo. Keep skeletons lean: a page's skeleton is sent inside that page's
 * payload too.
 */

export type SkeletonTone = "light" | "dark";

const TONES = {
  light: { soft: "bg-line", strong: "bg-field/60" },
  dark: { soft: "bg-white/15", strong: "bg-white/25" },
} as const;

const LINE_WIDTHS = ["w-full", "w-11/12", "w-full", "w-5/6"] as const;

/** Each line's box is as tall as the real text's line: body text (17px on 27px) or a page's intro (19px on 30px). */
const LINE_SIZES = {
  body: { box: "h-[27px]", bar: "h-4" },
  lead: { box: "h-7.5", bar: "h-5" },
} as const;

type SkeletonLinesProps = { count?: number; tone?: SkeletonTone; size?: keyof typeof LINE_SIZES };

/** Lines of text, the last one shorter, each as tall as a real line so nothing moves when the page arrives. */
export const SkeletonLines = ({ count = 4, tone = "light", size = "body" }: SkeletonLinesProps) => (
  <div className="flex flex-col">
    {Array.from({ length: count }, (_, index) => (
      <div key={index} className={`flex items-center ${LINE_SIZES[size].box}`}>
        <SkeletonBlock
          className={`${LINE_SIZES[size].bar} ${index === count - 1 ? "w-2/3" : LINE_WIDTHS[index % LINE_WIDTHS.length]} ${TONES[tone].soft}`}
        />
      </div>
    ))}
  </div>
);

/** An H1 line: as tall as the real heading's line (38–64px type on 1.04). */
export const SkeletonTitle = ({ width }: { width: string }) => (
  <SkeletonBlock className={`h-10 bg-field/60 md:h-14 lg:h-16.5 ${width}`} />
);

type SkeletonHeadingProps = { tone?: SkeletonTone; hasIntro?: boolean };

/** A section's eyebrow and heading (SectionHeading), optionally with the line under it. */
export const SkeletonHeading = ({ tone = "light", hasIntro = false }: SkeletonHeadingProps) => (
  <div className="flex flex-col gap-2.5">
    <SkeletonBlock className={`h-3.5 w-28 ${TONES[tone].soft}`} />
    <SkeletonBlock className={`h-9 w-3/4 max-w-120 ${TONES[tone].strong}`} />
    {hasIntro && <SkeletonBlock className={`h-5 w-11/12 max-w-150 ${TONES[tone].soft}`} />}
  </div>
);

type SkeletonCardsProps = {
  count: number;
  /** Columns of the real grid, e.g. "md:grid-cols-2 lg:grid-cols-3". */
  gridClassName: string;
};

/** Guide cards (BlogListCard): the photo on top, the topic, a two-line title, the text and the author under a hairline. */
export const SkeletonCards = ({ count, gridClassName }: SkeletonCardsProps) => (
  <div className={`grid gap-6 ${gridClassName}`}>
    {Array.from({ length: count }, (_, index) => (
      <div key={index} className="flex flex-col overflow-hidden rounded-lg border border-line bg-white">
        <SkeletonBlock className="aspect-3/2 rounded-none bg-rhodo-tint" />
        <div className="flex flex-col gap-3 px-6 pt-5.5 pb-6">
          <SkeletonBlock className="h-4 w-40 bg-line" />
          <div className="flex flex-col gap-1.5">
            <SkeletonBlock className="h-6 w-11/12 bg-field/60" />
            <SkeletonBlock className="h-6 w-2/3 bg-field/60" />
          </div>
          <SkeletonLines count={2} />
          <div className="flex items-center gap-2.5 border-t border-line pt-3.5">
            <SkeletonBlock className="size-8 rounded-full bg-line" />
            <SkeletonBlock className="h-4 w-28 bg-line" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

type SkeletonDarkTopProps = {
  /** How many lines the real title and intro run to on a wide screen. */
  titleLines?: number;
  introLines: number;
  /** What follows the intro (the blog search, the office's hours). */
  children?: ReactNode;
  className?: string;
};

/** The charcoal top of Blogs and Contact (PageTopDark): breadcrumb, label, title and intro, at their real line heights. */
export const SkeletonDarkTop = ({ titleLines = 1, introLines, children, className = "pb-14 md:pb-18" }: SkeletonDarkTopProps) => (
  <div className="bg-charcoal">
    <div className={`wrap pt-8 md:pt-10 ${className}`}>
      <SkeletonBlock className="h-5.5 w-40 bg-white/15" />
      <SkeletonBlock className="mt-9 h-4.5 w-44 bg-white/15 md:mt-12" />
      <div className="mt-4.5 flex flex-col">
        {Array.from({ length: titleLines }, (_, index) => (
          <SkeletonBlock key={index} className={`h-10 bg-white/25 md:h-14 lg:h-16.5 ${index === titleLines - 1 && titleLines > 1 ? "w-2/5" : "w-4/5 max-w-205"}`} />
        ))}
      </div>
      <div className="mt-5 max-w-180">
        <SkeletonLines count={introLines} tone="dark" size="lead" />
      </div>
      {children}
    </div>
  </div>
);
