"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { useId, useRef, useState } from "react";

type Tab = {
  title: string;
  /** A small count after the title ("12"), with its words for screen readers in `noteLabel`. */
  note?: string;
  noteLabel?: string;
};

type TabsProps = {
  /** What the tabs choose between, for screen readers ("Packing groups"). */
  label: string;
  tabs: readonly Tab[];
  /** One panel per tab, rendered on the server: all are in the page (only hidden), so search engines read every one. */
  panels: readonly ReactNode[];
};

const STEPS: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

const TAB =
  "inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-solid px-3.5 font-[inherit] text-sm leading-none font-bold transition-colors motion-reduce:transition-none";

/** Tabs as a row of pills over their panels (design: `.seg`): arrow keys (and Home, End) move between tabs, as screen-reader users expect. */
export const Tabs = ({ label, tabs, panels }: TabsProps) => {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const choose = (index: number) => {
    setActive(index);
    tabRefs.current[index]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      choose(event.key === "Home" ? 0 : tabs.length - 1);
      return;
    }
    const step = STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    choose((active + step + tabs.length) % tabs.length);
  };

  return (
    <div className="flex flex-col gap-3.5">
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
        {tabs.map((tab, index) => {
          const isActive = index === active;
          return (
            <button
              key={tab.title}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-selected={isActive}
              aria-controls={`${id}-panel-${index}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={onKeyDown}
              className={`${TAB} ${isActive ? "border-forest bg-forest text-snow" : "border-control bg-snow text-text hover:border-forest"}`}
            >
              {tab.title}
              {tab.note && (
                <span className={`font-semibold ${isActive ? "text-snow/80" : "text-label"}`}>
                  {tab.note}
                  {tab.noteLabel && <span className="sr-only"> {tab.noteLabel}</span>}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {panels.map((panel, index) => (
        <div key={tabs[index]?.title ?? index} role="tabpanel" id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`} tabIndex={0} hidden={index !== active} className="focus-visible:outline-offset-4">
          {panel}
        </div>
      ))}
    </div>
  );
};
