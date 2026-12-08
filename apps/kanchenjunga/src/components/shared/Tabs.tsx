"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { useId, useRef, useState } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";
import type { TrailIconName } from "@/components/ui/TrailIcon";

type TabsProps = {
  /** What the tabs choose between, for screen readers ("Packing list"). */
  label: string;
  /** `note`: a count or short word after the title. */
  tabs: readonly { title: string; icon?: TrailIconName; note?: string }[];
  /** One panel per tab, rendered on the server: all are in the page (only hidden), so search engines read every one. */
  panels: readonly ReactNode[];
};

/** Arrow keys move between the tabs (up and down as well, as the list stands upright on a wide screen). */
const STEPS: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

/**
 * Tabs beside their panel (design: the packing list): a column of tabs on a wide screen, a row that scrolls sideways on
 * a phone; the chosen tab is red.
 */
export const Tabs = ({ label, tabs, panels }: TabsProps) => {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step = STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-6">
      <div role="tablist" aria-label={label} className="-mx-1 flex gap-1.5 overflow-x-auto px-1 py-1 [scrollbar-width:none] lg:flex-col lg:overflow-visible">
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
              className={`flex min-h-11 flex-none cursor-pointer items-center gap-2.5 rounded-brand border-[1.5px] border-solid py-1.5 pr-3.5 pl-2 text-left font-[inherit] text-[15px] leading-5 font-bold lg:w-full ${isActive ? "border-rhodo bg-rhodo text-white" : "border-line bg-white text-charcoal hover:border-rhodo"}`}
            >
              {tab.icon && (
                <span aria-hidden="true" className="inline-flex size-7 flex-none items-center justify-center">
                  <TrailIcon name={tab.icon} size={19} />
                </span>
              )}
              <span className="flex-1 whitespace-nowrap lg:whitespace-normal">{tab.title}</span>
              {tab.note && <span className="text-[13px] font-semibold opacity-80">{tab.note}</span>}
            </button>
          );
        })}
      </div>
      {panels.map((panel, index) => (
        <div key={tabs[index]?.title ?? index} role="tabpanel" id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`} hidden={index !== active} className="min-w-0">
          {panel}
        </div>
      ))}
    </div>
  );
};
