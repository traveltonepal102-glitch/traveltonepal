import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

/**
 * Building blocks of the page skeletons (each route's `loading.tsx`), in the booking-style colours: `rule` blocks (and
 * `control` for titles) on the white page and the paper banner, `tint-line` on the green panels, light ones on night.
 * Keep skeletons lean: a page's skeleton is sent inside that page's payload too.
 */

export type SkeletonTone = "light" | "tint" | "dark";

const TONES = {
  light: { soft: "bg-rule", strong: "bg-control/70" },
  tint: { soft: "bg-tint-line", strong: "bg-tint-line" },
  dark: { soft: "bg-white/15", strong: "bg-white/25" },
} as const;

const LINE_WIDTHS = ["w-full", "w-11/12", "w-full", "w-5/6"] as const;

/** Each line's box is as tall as the real text's line: body text (17px on 1.65, 28px) or the design's `.small` (15px on 22px). */
const LINE_SIZES = {
  body: { box: "h-7", bar: "h-4" },
  small: { box: "h-5.5", bar: "h-3.5" },
} as const;

type SkeletonLinesProps = { count?: number; tone?: SkeletonTone; size?: keyof typeof LINE_SIZES };

/** Lines of text, the last one shorter, each as tall as a real line so nothing moves when the page arrives. */
export const SkeletonLines = ({ count = 4, tone = "light", size = "body" }: SkeletonLinesProps) => (
  <div className="flex flex-col">
    {Array.from({ length: count }, (_, index) => (
      <div key={index} className={`flex items-center ${LINE_SIZES[size].box}`}>
        <SkeletonBlock className={`${LINE_SIZES[size].bar} ${index === count - 1 ? "w-2/3" : LINE_WIDTHS[index % LINE_WIDTHS.length]} ${TONES[tone].soft}`} />
      </div>
    ))}
  </div>
);

/** An H1 line: as tall as the real heading's line (40px type on 1.15, 30px on a phone). */
export const SkeletonTitle = ({ width, tone = "light" }: { width: string; tone?: SkeletonTone }) => (
  <div className="flex h-[35px] items-center min-[641px]:h-[46px]">
    <SkeletonBlock className={`h-7 min-[641px]:h-9 ${TONES[tone].strong} ${width}`} />
  </div>
);

/** The small label above a heading (the `eyebrow`, 16px tall). */
export const SkeletonEyebrow = ({ tone = "light" }: { tone?: SkeletonTone }) => (
  <div className="flex h-4 items-center">
    <SkeletonBlock className={`h-3 w-28 ${TONES[tone].soft}`} />
  </div>
);

type SkeletonHeadingProps = { tone?: SkeletonTone; hasEyebrow?: boolean; hasIntro?: boolean };

/** A section's head (SectionHeading: the 24px uppercase heading on 30px, 8px apart), optionally with its label and the line under it. */
export const SkeletonHeading = ({ tone = "light", hasEyebrow = false, hasIntro = false }: SkeletonHeadingProps) => (
  <div className="flex flex-col gap-2">
    {hasEyebrow && <SkeletonEyebrow tone={tone} />}
    <div className="flex h-7.5 items-center">
      <SkeletonBlock className={`h-5 w-2/3 max-w-80 ${TONES[tone].strong}`} />
    </div>
    {hasIntro && (
      <div className="flex h-7 items-center">
        <SkeletonBlock className={`h-4 w-11/12 max-w-150 ${TONES[tone].soft}`} />
      </div>
    )}
  </div>
);

type SkeletonCardsProps = {
  count: number;
  /** Columns of the real grid, e.g. "md:grid-cols-2 lg:grid-cols-3". */
  gridClassName: string;
};

/** Blog cards (design: `.postcard`): the 16:10 photo in a white card, then the topic line, the title, the excerpt and the author. */
export const SkeletonCards = ({ count, gridClassName }: SkeletonCardsProps) => (
  <div className={`grid gap-5 ${gridClassName}`}>
    {Array.from({ length: count }, (_, index) => (
      <div key={index} className="card flex flex-col overflow-hidden">
        <SkeletonBlock className="aspect-16/10 rounded-none bg-rule" />
        <div className="flex flex-col gap-1.5 px-4 pt-3.5 pb-4.5">
          <SkeletonBlock className="h-3 w-1/3 bg-rule" />
          <SkeletonBlock className="h-4.5 w-11/12 bg-control/70" />
          <SkeletonBlock className="h-3.5 w-full bg-rule" />
          <SkeletonBlock className="h-3.5 w-1/2 bg-rule" />
          <SkeletonBlock className="mt-2.5 h-3 w-1/4 bg-rule" />
        </div>
      </div>
    ))}
  </div>
);

type SkeletonPageTopProps = {
  /** How many lines the real title runs to on a wide screen. */
  titleLines?: number;
  /** How many lines the real intro runs to on a wide screen (it is at most 64ch wide). */
  introLines: number;
  /** Whether the real top has a label above the title. */
  hasEyebrow?: boolean;
};

/** The top of an inner page (design: `.banner` on the paper): breadcrumb, label, title and intro, at their real line heights. */
export const SkeletonPageTop = ({ titleLines = 1, introLines, hasEyebrow = true }: SkeletonPageTopProps) => (
  <div className="banner">
    <div className="wrap flex flex-col">
      <div className="flex h-6 items-center">
        <SkeletonBlock className="h-3 w-36 bg-rule" />
      </div>
      {hasEyebrow && (
        <div className="mt-4.5">
          <SkeletonEyebrow />
        </div>
      )}
      <div className={`flex flex-col ${hasEyebrow ? "mt-1.5" : "mt-3.5"}`}>
        {Array.from({ length: titleLines }, (_, index) => (
          <SkeletonTitle key={index} width={index === titleLines - 1 && titleLines > 1 ? "w-2/5" : "w-4/5 max-w-150"} />
        ))}
      </div>
      <div className="mt-2.5 max-w-[64ch]">
        <SkeletonLines count={introLines} />
      </div>
    </div>
  </div>
);

type SkeletonMenuBarProps = { count: number };

/** The bar of section links under a page's top (the trek page's section menu): links in one row on white. */
export const SkeletonMenuBar = ({ count }: SkeletonMenuBarProps) => (
  <div className="border-0 border-b border-solid border-rule bg-snow">
    <div className="wrap flex h-14 items-center gap-7 overflow-hidden">
      {Array.from({ length: count }, (_, index) => (
        <SkeletonBlock key={index} className="h-3.5 w-20 flex-none bg-rule" />
      ))}
    </div>
  </div>
);
