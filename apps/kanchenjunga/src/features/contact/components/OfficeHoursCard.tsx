import type { OfficeSchedule } from "@ttn/config/contact";
import { officeHoursAbroad, officeHoursIn } from "@ttn/site-data/officeHours";
import type { VisitorZone } from "@ttn/site-data/officeHours";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import { CONTACT_WORDS } from "../contactWords";

// Nepal keeps one time all year, so any day gives its hours.
const ANY_DAY = new Date(Date.UTC(2026, 0, 15));
const CELL = "py-2.5 text-right font-semibold whitespace-nowrap text-charcoal";

type OfficeHoursCardProps = { schedule: OfficeSchedule; zones: readonly VisitorZone[]; timeNote: string };

/** The office hours in Nepal and in the places picked in Pages › Contact, in their summer and winter time. Left out without places. */
export const OfficeHoursCard = async ({ schedule, zones, timeNote }: OfficeHoursCardProps) => {
  const times = officeHoursAbroad(schedule, zones);
  if (times.length === 0) return null;
  const words = (await localWords(CONTACT_WORDS)).hours;

  return (
    <section aria-labelledby="contact-hours-h" className="rounded-lg border border-solid border-line p-6 md:px-8 md:py-7">
      <h2 id="contact-hours-h" className="flex items-center gap-2.5 text-xl! leading-6.5!">
        <TrailIcon name="clock" size={22} className="text-rhodo" />
        {words.heading}
      </h2>
      {schedule.daysLabel && <p className="mt-1.5 text-sm leading-5 text-muted">{schedule.daysLabel}</p>}
      <table className="mt-2.5 w-full border-collapse text-[15px] leading-5.5">
        <thead className="sr-only">
          <tr>
            <th scope="col">{words.place}</th>
            <th scope="col">{words.summer}</th>
            <th scope="col">{words.winter}</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-0 border-t border-solid border-line">
            <th scope="row" className="py-2.5 pr-3 text-left font-normal">
              {words.nepal}
            </th>
            <td colSpan={2} className={CELL}>
              {officeHoursIn(schedule, "Asia/Kathmandu", ANY_DAY)}
            </td>
          </tr>
          {times.map((time) => (
            <tr key={time.place} className="border-0 border-t border-solid border-line">
              <th scope="row" className="py-2.5 pr-3 text-left font-normal">
                {time.place}
              </th>
              <td className={`${CELL} pr-3`}>
                <span aria-hidden="true" className="block text-xs leading-4 font-normal text-muted">{words.summer}</span>
                {time.summer}
              </td>
              <td className={CELL}>
                <span aria-hidden="true" className="block text-xs leading-4 font-normal text-muted">{words.winter}</span>
                {time.winter}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3.5 text-sm leading-5.5 text-muted">{timeNote || words.timeNote}</p>
    </section>
  );
};
