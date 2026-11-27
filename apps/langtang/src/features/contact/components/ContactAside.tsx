import { officeHoursAbroad } from "@ttn/site-data/officeHours";
import Image from "next/image";

import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";

import type { ContactPageContent } from "../types";

type ContactAsideProps = { page: Pick<ContactPageContent, "timeZones" | "timeNote"> };

/**
 * Beside the form (design: Contact, "Time difference" and the red panda's tip): our office hours in the visitor's own
 * time, for the places picked in Pages › Contact (left out without office hours), and a tip for a quicker answer.
 */
export const ContactAside = async ({ page }: ContactAsideProps) => {
  const { schedule } = await getSiteSettings();
  const times = officeHoursAbroad(schedule, page.timeZones);

  return (
    <aside aria-label="Time difference" className="flex flex-[1_1_320px] flex-col gap-4">
      {times.length > 0 && (
        <div className="rounded-lg bg-mist p-5.5 text-night">
          <h2 className="mb-1.5 text-[21px]!">Our office hours in your time</h2>
          <p className="mb-3 text-[15px]">Nepal time is UTC+5:45, with no summer time.</p>
          <table className="w-full border-collapse text-[15px]">
            <thead>
              <tr className="text-left text-[13px] font-bold">
                <th scope="col" className="pb-1.5">
                  City
                </th>
                <th scope="col" className="pb-1.5">
                  Summer
                </th>
                <th scope="col" className="pb-1.5">
                  Winter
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
          <p className="mt-3 text-sm">{page.timeNote || "Outside these hours? Leave a WhatsApp message. We reply first thing in the morning."}</p>
        </div>
      )}
      <div className="flex items-center gap-3.5 rounded-lg bg-fur px-5 py-4.5">
        <Image src="/brand/red-panda.png" alt="" width={116} height={128} sizes="52px" className="size-13 flex-none object-contain" />
        <p className="text-[15px] leading-normal">
          <strong>The red panda says:</strong> include your dates and group size, and we can send a clear price in our first reply.
        </p>
      </div>
    </aside>
  );
};
