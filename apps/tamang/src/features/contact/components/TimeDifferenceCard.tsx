import { officeHoursAbroad } from "@ttn/site-data/officeHours";

import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";

import { CONTACT_WORDS } from "../contactWords";
import type { ContactPageContent } from "../types";
import { KathmanduClock } from "./KathmanduClock";

type TimeDifferenceCardProps = { page: Pick<ContactPageContent, "timeZones" | "timeNote"> };

/**
 * "Nepal is ahead of you" (design: Contact, the clay-edged card): the time in Kathmandu now, and our office hours in the
 * visitor's own time, summer and winter, for the places picked in Pages › Contact (left out without office hours).
 */
export const TimeDifferenceCard = async ({ page }: TimeDifferenceCardProps) => {
  const [{ schedule }, { time: words }] = await Promise.all([getSiteSettings(), localWords(CONTACT_WORDS)]);
  const times = officeHoursAbroad(schedule, page.timeZones);

  return (
    <div className="flex flex-col gap-2 rounded-md border-[1.5px] border-solid border-rust bg-snow px-5 py-4.5">
      <h2 className="text-[19px] leading-snug">{words.heading}</h2>
      <KathmanduClock />
      <p className="text-[15px] text-muted">{words.nepalTime}</p>
      {times.length > 0 && (
        <>
          <ul aria-label={words.listLabel} className="m-0 flex list-none flex-col p-0 text-[15px]">
            {times.map((time) => (
              <li key={time.place} className="flex flex-col gap-0.5 border-0 border-t border-solid border-line-soft py-2">
                <span className="text-muted">{time.place}</span>
                <span className="flex flex-wrap gap-x-4 font-bold">
                  <span>
                    <span className="text-[13px] font-normal text-muted">{words.summer}</span> {time.summer}
                  </span>
                  <span>
                    <span className="text-[13px] font-normal text-muted">{words.winter}</span> {time.winter}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted">{page.timeNote || words.timeNote}</p>
        </>
      )}
    </div>
  );
};
