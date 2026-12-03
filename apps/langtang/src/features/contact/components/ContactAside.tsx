import { officeHoursAbroad } from "@ttn/site-data/officeHours";
import Image from "next/image";

import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";

import { CONTACT_WORDS } from "../contactWords";
import type { ContactPageContent } from "../types";

type ContactAsideProps = { page: Pick<ContactPageContent, "timeZones" | "timeNote"> };

/**
 * Beside the form (design: Contact, "Time difference" and the red panda's tip): our office hours in the visitor's own
 * time, for the places picked in Pages › Contact (left out without office hours), and a tip for a quicker answer.
 */
export const ContactAside = async ({ page }: ContactAsideProps) => {
  const [{ schedule }, { aside: words }] = await Promise.all([getSiteSettings(), localWords(CONTACT_WORDS)]);
  const times = officeHoursAbroad(schedule, page.timeZones);

  return (
    <aside aria-label={words.label} className="flex flex-[1_1_320px] flex-col gap-4">
      {times.length > 0 && (
        <div className="rounded-lg bg-mist p-5.5 text-night">
          <h2 className="mb-1.5 text-[21px]!">{words.heading}</h2>
          <p className="mb-3 text-[15px]">{words.nepalTime}</p>
          <table className="w-full border-collapse text-[15px]">
            <thead>
              <tr className="text-left text-[13px] font-bold">
                <th scope="col" className="pb-1.5">
                  {words.city}
                </th>
                <th scope="col" className="pb-1.5">
                  {words.summer}
                </th>
                <th scope="col" className="pb-1.5">
                  {words.winter}
                </th>
              </tr>
            </thead>
            <tbody>
              {times.map((time) => (
                <tr key={time.place} className="border-0 border-t border-solid border-glacier-soft">
                  <th scope="row" className="py-2.5 pr-3 text-left font-normal">
                    {time.place}
                  </th>
                  <td className="py-2.5 pr-3 font-display font-bold whitespace-nowrap">
                    {time.summer}
                  </td>
                  <td className="py-2.5 font-display font-bold whitespace-nowrap">
                    {time.winter}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-sm">{page.timeNote || words.timeNote}</p>
        </div>
      )}
      <div className="flex items-center gap-3.5 rounded-lg bg-fur px-5 py-4.5">
        <Image src="/brand/red-panda.png" alt="" width={116} height={128} sizes="52px" className="size-13 flex-none object-contain" />
        <p className="text-[15px] leading-normal">
          <strong>{words.tipLead}</strong>
          {words.tip}
        </p>
      </div>
    </aside>
  );
};
