"use client";

import type { ReactNode } from "react";
import { useId } from "react";

import type { TrekListFilters, TrekListItem } from "../lib/trekList";
import { countTrekListOption, toggled, trekListOptions } from "../lib/trekListOptions";
import type { TrekListWords } from "../lib/trekListWords";
import { changeTrekList } from "./showTrekList";

type TrekListFilterFieldsProps = { items: readonly TrekListItem[]; filters: TrekListFilters; words: TrekListWords };

const Group = ({ legend, children }: { legend: string; children: ReactNode }) => (
  <fieldset className="m-0 min-w-0 border-0 border-b border-solid border-(--tl-line) px-4.5 py-4 last:border-b-0">
    <legend className="float-left mb-2 w-full p-0 text-[13px] leading-5 font-bold tracking-[0.06em] text-(--tl-muted) uppercase">{legend}</legend>
    <div className="clear-both">{children}</div>
  </fieldset>
);

type CheckProps = { label: string; count: number; isChecked: boolean; onToggle: () => void };

const Check = ({ label, count, isChecked, onToggle }: CheckProps) => (
  <label className="flex min-h-10 cursor-pointer items-center gap-2.5 text-[15px] leading-5 text-(--tl-text)">
    <input type="checkbox" checked={isChecked} onChange={onToggle} className="m-0 size-5 flex-none cursor-pointer accent-(--tl-accent)" />
    <span className="flex-1">{label}</span>
    <span className="text-[13px] text-(--tl-muted)">{count}</span>
  </label>
);

/** The filters themselves: length (one at a time), season and difficulty, each with how many treks it would show. */
export const TrekListFilterFields = ({ items, filters, words }: TrekListFilterFieldsProps) => {
  const name = useId();
  const { lengths, seasons, levels } = trekListOptions(items);
  return (
    <>
      {lengths.length > 0 && (
        <Group legend={words.length}>
          <div className="flex flex-wrap gap-1.5">
            {[null, ...lengths].map((length) => (
              <label
                key={length ?? "any"}
                className="relative inline-flex min-h-10 flex-[1_1_40%] cursor-pointer items-center justify-center rounded-(--tl-control) border border-solid border-(--tl-line) bg-(--tl-page) px-2 text-center text-sm leading-5 font-medium text-(--tl-text) hover:border-(--tl-accent) has-checked:border-(--tl-accent) has-checked:bg-(--tl-accent) has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--tl-ink)"
              >
                <input type="radio" name={name} checked={filters.length === length} onChange={() => changeTrekList({ length })} className="sr-only" />
                {length ? words.lengths[length] : words.anyLength}
              </label>
            ))}
          </div>
        </Group>
      )}
      {seasons.length > 0 && (
        <Group legend={words.season}>
          {seasons.map((season) => (
            <Check
              key={season}
              label={words.seasons[season]}
              count={countTrekListOption(items, filters, { seasons: [season] })}
              isChecked={filters.seasons.includes(season)}
              onToggle={() => changeTrekList((current) => ({ seasons: toggled(current.seasons, season) }))}
            />
          ))}
        </Group>
      )}
      {levels.length > 0 && (
        <Group legend={words.level}>
          {levels.map(({ value, label }) => (
            <Check
              key={value}
              label={label}
              count={countTrekListOption(items, filters, { levels: [value] })}
              isChecked={filters.levels.includes(value)}
              onToggle={() => changeTrekList((current) => ({ levels: toggled(current.levels, value) }))}
            />
          ))}
        </Group>
      )}
    </>
  );
};
