import { formatAltitude } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { routeOf } from "../itineraryDays";
import type { HomeDay } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { CARD } from "./contentStyles";

const HEAD = "border-0 border-b border-solid border-rule bg-shade px-3 py-2.5 text-left text-xs leading-4 font-bold tracking-[0.06em] text-label uppercase";
const CELL = "border-0 border-b border-solid border-rule-soft px-3 py-2.75 align-top";

/**
 * "Itinerary at a glance" (design: V2Home `.tbl`): a row a day with its route (the title without its altitudes), its
 * altitude (bold on the high point), its walking time and where it sleeps. Scrolls sideways on a narrow phone.
 */
export const ItineraryGlance = async ({ days }: { days: readonly HomeDay[] }) => {
  if (days.length === 0) return null;
  const language = await currentLanguage();
  const words = SECTION_WORDS[language].glance;
  return (
    <>
      <h3 className="m-0 mt-3.5 font-body text-[17px] leading-[1.4] font-bold tracking-normal text-night">{words.title}</h3>
      <div role="group" aria-label={words.label} tabIndex={0} className={`${CARD} mt-2.5 overflow-hidden max-[640px]:overflow-x-auto`}>
        <table className="w-full border-collapse text-[15px] leading-5.5 max-[640px]:min-w-140">
          <thead>
            <tr>
              {words.columns.map((column) => (
                <th key={column} scope="col" className={HEAD}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="[&_tr:last-child_td]:border-b-0">
            {days.map((day) => (
              <tr key={day.number}>
                <td className={`${CELL} font-bold`}>{day.number}</td>
                <td className={CELL}>{routeOf(day.title)}</td>
                <td className={`${CELL} whitespace-nowrap ${day.isHighPoint ? "font-bold" : ""}`}>{formatAltitude(day.altitudeM, language)}</td>
                <td className={`${CELL} text-muted`}>{day.duration ?? "–"}</td>
                <td className={`${CELL} text-muted`}>{day.place || "–"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};
