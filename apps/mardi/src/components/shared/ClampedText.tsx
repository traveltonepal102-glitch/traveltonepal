"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";

import { useWords } from "@/lib/i18n/useWords";

import { foldHeight } from "./foldHeight";
import { SHARED_COMPONENT_WORDS } from "./sharedWords";

type ClampedTextProps = {
  /** The text; it sets its own colour and spacing. */
  children: ReactNode;
  /** Classes for the wrapper; give it the text's size so a line (`lh`) is the text's line. */
  className?: string;
  /** How many lines show before "Read more" (5 by default). */
  lines?: number;
  /** The button's colours, for a dark background (forest by default). */
  buttonClassName?: string;
  /** A chevron after the button's words (down to read more, up to read less) instead of an underline. */
  hasChevron?: boolean;
  /** The button's words while folded ("Read more" in the page's language by default; "Read full overview" on a trek page). */
  moreLabel?: string;
};

const BUTTON_LOOKS = {
  underline: "text-[15px] underline underline-offset-2",
  chevron: "gap-1.5 text-base no-underline",
} as const;

/** The bottoms of the text's line boxes, measured from the top of `content`. */
const lineBottomsOf = (content: HTMLElement) => {
  const range = document.createRange();
  range.selectNodeContents(content);
  const top = content.getBoundingClientRect().top;
  return Array.from(range.getClientRects(), (rect) => rect.bottom - top);
};

/** One line's height in pixels (`normal` line heights are about 1.2 times the font size). */
const lineHeightOf = (content: HTMLElement) => {
  const style = getComputedStyle(content);
  const lineHeight = parseFloat(style.lineHeight);
  return Number.isNaN(lineHeight) ? parseFloat(style.fontSize) * 1.2 : lineHeight;
};

/**
 * Shows the first lines of a text, and "Read more" / "Read less" only when it is longer. The fold ends on a whole line
 * (never half a line) and its last line fades, as in the design. The whole text is in the HTML from the
 * start (only cut off), so search engines read all of it.
 */
export const ClampedText = ({ children, className = "", lines = 5, buttonClassName = "text-forest hover:text-forest-deep", hasChevron = false, moreLabel }: ClampedTextProps) => {
  const words = useWords(SHARED_COMPONENT_WORDS);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isLong, setIsLong] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  // Until the browser has measured the lines, the fold is `lines` lines high (the server's HTML).
  const [fold, setFold] = useState<number | null>(null);
  const contentId = useId();

  // Where the lines end depends on the width and the font, known only in the browser. Once open, the button stays.
  useEffect(() => {
    const content = contentRef.current;
    if (!content || isExpanded) return;
    const measure = () => {
      const maxHeight = lines * lineHeightOf(content);
      setIsLong(content.offsetHeight > maxHeight + 1);
      setFold(foldHeight(lineBottomsOf(content), maxHeight));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    return () => observer.disconnect();
  }, [isExpanded, lines]);

  const toggle = () => {
    setIsExpanded((current) => !current);
    // After "Read less" the text gets shorter: bring its start back into view when it was scrolled past.
    const box = contentRef.current;
    if (isExpanded && box && box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: "start" });
  };

  const isFolded = !isExpanded;
  // The last line fades but stays readable, so it shows the text goes on.
  const fade = isLong && isFolded ? "mask-[linear-gradient(to_bottom,black_calc(100%-1lh),rgb(0_0_0/0.25))]" : "";

  return (
    <div className={`flex flex-col items-start ${className}`} style={{ "--fold": fold === null ? `${lines}lh` : `${fold}px` } as CSSProperties}>
      <div id={contentId} className={`w-full ${isFolded ? "max-h-(--fold) overflow-hidden" : ""} ${fade}`}>
        <div ref={contentRef}>{children}</div>
      </div>
      {isLong && (
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={contentId}
          onClick={toggle}
          className={`inline-flex min-h-11 cursor-pointer items-center border-0 bg-transparent p-0 font-[inherit] font-semibold ${BUTTON_LOOKS[hasChevron ? "chevron" : "underline"]} ${buttonClassName}`}
        >
          {isExpanded ? words.readLess : (moreLabel ?? words.readMore)}
          {hasChevron && <TrailIcon name="chevron" size={18} className={isExpanded ? "rotate-180" : undefined} />}
        </button>
      )}
    </div>
  );
};
