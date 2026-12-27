"use client";

import type { TrekListShortcut } from "../lib/trekList";
import type { TrekListWords } from "../lib/trekListWords";
import { changeTrekList } from "./showTrekList";
import type { TrekListIcons } from "./trekListIcons";
import { FOCUS } from "./trekListStyles";

type TrekListShortcutsProps = { offered: readonly TrekListShortcut[]; active: TrekListShortcut | null; words: TrekListWords; icons: TrekListIcons };

/** One-tap filters under the page's top, one at a time; they scroll sideways on a phone. */
export const TrekListShortcuts = ({ offered, active, words, icons }: TrekListShortcutsProps) => (
  <div className="border-0 border-b border-solid border-(--tl-line) bg-white">
    <div role="group" aria-label={words.shortcuts} className="wrap flex gap-2 overflow-x-auto py-3.5 [scrollbar-width:none]">
      {[null, ...offered].map((shortcut) => (
        <button
          key={shortcut ?? "all"}
          type="button"
          aria-pressed={shortcut === active}
          onClick={() => changeTrekList({ shortcut })}
          className={`inline-flex min-h-10 flex-none cursor-pointer items-center gap-1.5 rounded-full border border-solid px-3.5 font-[inherit] text-sm font-bold whitespace-nowrap ${FOCUS} ${
            shortcut === active ? "border-(--tl-band) bg-(--tl-band) text-white" : "border-(--tl-field) bg-white text-(--tl-text) hover:border-(--tl-accent)"
          }`}
        >
          {icons[shortcut ?? "all"]}
          {shortcut ? words.shortcut[shortcut] : words.allTreks}
        </button>
      ))}
    </div>
  </div>
);
