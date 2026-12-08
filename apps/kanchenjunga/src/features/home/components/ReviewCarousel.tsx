"use client";

import type { ReactNode } from "react";
import { Children, useRef, useState } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { SMALL_PART_WORDS } from "../words/clientWords";

type ReviewCarouselProps = {
  /** The section's heading, with the arrows beside it. */
  heading: ReactNode;
  /** The review cards, drawn on the server: all in the page, a row that scrolls sideways. */
  children: ReactNode;
};

const ARROW =
  "inline-flex size-13 flex-none cursor-pointer items-center justify-center rounded-full border-[1.5px] border-solid border-charcoal bg-transparent text-charcoal transition-colors hover:border-rhodo hover:bg-rhodo hover:text-white motion-reduce:transition-none";

/**
 * Reviews as a carousel (design: Main, "reviews carousel"): three cards across a laptop, two on a tablet, one on a phone
 * (swipe there); the arrows move a screen at a time and go round, a dot per card shows where you are and jumps there.
 */
export const ReviewCarousel = ({ heading, children }: ReviewCarouselProps) => {
  const words = useWords(SMALL_PART_WORDS).reviews;
  const listRef = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  const cards = Children.toArray(children);

  const cardAt = (index: number) => listRef.current?.children[index] as HTMLElement | undefined;
  const goTo = (index: number) => {
    const list = listRef.current;
    const card = cardAt(index);
    if (list && card) list.scrollTo({ left: card.offsetLeft - list.offsetLeft });
  };
  const move = (direction: 1 | -1) => {
    const list = listRef.current;
    if (!list) return;
    const isAtEnd = direction === 1 ? list.scrollLeft + list.clientWidth >= list.scrollWidth - 4 : list.scrollLeft <= 4;
    if (isAtEnd) list.scrollTo({ left: direction === 1 ? 0 : list.scrollWidth });
    else list.scrollBy({ left: direction * list.clientWidth });
  };
  const onScroll = () => {
    const list = listRef.current;
    const step = (cardAt(1)?.offsetLeft ?? 0) - (cardAt(0)?.offsetLeft ?? 0);
    if (list && step > 0) setCurrent(Math.min(cards.length - 1, Math.round(list.scrollLeft / step)));
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-6">
        {heading}
        {cards.length > 1 && (
          <div className="flex gap-3">
            <button type="button" onClick={() => move(-1)} aria-label={words.previous} className={ARROW}>
              <TrailIcon name="chevron" size={20} className="rotate-90" />
            </button>
            <button type="button" onClick={() => move(1)} aria-label={words.next} className={ARROW}>
              <TrailIcon name="chevron" size={20} className="-rotate-90" />
            </button>
          </div>
        )}
      </div>
      <ul ref={listRef} onScroll={onScroll} className="m-0 flex list-none snap-x snap-mandatory items-start gap-4 overflow-x-auto p-0 pb-2 [scrollbar-width:none] motion-safe:scroll-smooth">
        {cards.map((card, index) => (
          <li key={index} className="w-full flex-none snap-start md:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]">
            {card}
          </li>
        ))}
      </ul>
      {cards.length > 1 && (
        <div className="-mt-3 flex flex-wrap justify-center gap-1">
          {cards.map((_, index) => (
            <button key={index} type="button" onClick={() => goTo(index)} aria-label={words.show(index + 1, cards.length)} aria-current={index === current || undefined} className="inline-flex size-11 cursor-pointer items-center justify-center border-0 bg-transparent p-0">
              <span className={`block h-2 rounded-full transition-[width] motion-reduce:transition-none ${index === current ? "w-7 bg-rhodo" : "w-2 bg-field"}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
