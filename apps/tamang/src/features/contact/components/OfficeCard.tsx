import { getEmailUrl, officeDaysLabel, officeHoursLabel } from "@ttn/config/contact";

import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { CONTACT_WORDS } from "../contactWords";
import { CONTACT_SECTIONS } from "../sections";

/**
 * "Our office" (design: Contact, beside the form): the address on the slab, then the opening hours, number, email and a
 * link down to the map, all from Site settings; each line is left out while blank, and the card with none.
 */
export const OfficeCard = async () => {
  const [{ officeAddress, officeHours: savedHours, schedule, phoneDisplay, email, officeMap }, language] = await Promise.all([getSiteSettings(), currentLanguage()]);
  const words = CONTACT_WORDS[language].office;
  // Site settings words the hours in English; the page's language names the days.
  const officeHours = savedHours && officeHoursLabel({ ...schedule, daysLabel: officeDaysLabel(schedule.openDays, language) }, language);
  const hasMap = Boolean(officeMap.url || officeMap.embedUrl);
  if (!officeAddress && !phoneDisplay && !email) return null;

  const rows = [
    { term: words.open, value: officeHours },
    { term: words.phone, value: phoneDisplay },
    {
      term: words.email,
      value: email && (
        <a href={getEmailUrl()} rel="nofollow" className="[overflow-wrap:anywhere]">
          {email}
        </a>
      ),
    },
    { term: words.map, value: hasMap && <a href={`#${CONTACT_SECTIONS.office}`}>{words.seeMap}</a> },
  ].filter((row) => row.value);

  return (
    <div className="overflow-hidden rounded-md border border-solid border-line bg-snow">
      <div className="slab flex flex-col gap-1 px-5 py-4.5">
        <h2 className="eyebrow text-xs text-rose">{words.label}</h2>
        {officeAddress && <p className="font-display text-[22px] leading-tight font-semibold text-snow">{officeAddress}</p>}
      </div>
      {rows.length > 0 && (
        <dl className="m-0 px-5 pt-2 pb-4 text-[15px]">
          {rows.map((row) => (
            <div key={row.term} className="flex justify-between gap-4 border-0 border-b border-solid border-line-soft py-2.5 last:border-b-0">
              <dt className="text-muted">{row.term}</dt>
              <dd className="m-0 text-right font-bold">{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
};
