import { officeHoursAbroad } from "@ttn/site-data/officeHours";
import type { VisitorZone } from "@ttn/site-data/officeHours";

import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { CONTACT_WORDS } from "../contactWords";

type OfficeHoursCardProps = { timeZones: readonly VisitorZone[]; timeNote: string };

/** "Office hours, Nepal time" from Site settings, with the same hours where our visitors live (Pages › Contact). Left out without hours. */
export const OfficeHoursCard = async ({ timeZones, timeNote }: OfficeHoursCardProps) => {
  const language = await currentLanguage();
  const { officeHours, schedule } = await getSiteSettings(language);
  if (!officeHours) return null;
  const words = CONTACT_WORDS[language].hours;
  const times = officeHoursAbroad(schedule, timeZones);

  return (
    <div className="card px-5 py-4.5">
      <p className="eyebrow">{words.eyebrow}</p>
      <p className="mt-1.5 font-bold text-night">{officeHours}</p>
      {times.length > 0 && (
        <dl className="mt-2.5 flex flex-col gap-1.5 text-small">
          {times.map((time) => (
            <div key={time.place} className="flex justify-between gap-3">
              <dt className="text-muted">{time.place}</dt>
              <dd className="text-right">
                {time.summer}
                {time.winter !== time.summer && <span className="block text-fine text-muted">{words.winter(time.winter)}</span>}
              </dd>
            </div>
          ))}
        </dl>
      )}
      <p className="mt-2.5 text-fine text-muted">{timeNote || words.timeNote}</p>
    </div>
  );
};
