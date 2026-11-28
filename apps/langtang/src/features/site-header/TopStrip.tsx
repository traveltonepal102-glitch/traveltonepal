import type { SiteSettings } from "@/features/site-settings/types";

/** "Kathmandu, Nepal" from the office address: its last two parts. */
const cityOf = (address: string) => address.split(",").map((part) => part.trim()).filter(Boolean).slice(-2).join(", ");

/**
 * The night strip above the header (design: the top bar): the licence line on the left, the email and the number with
 * its apps on the right (wide screens only). Each part is left out while Site settings leaves it blank.
 */
export const TopStrip = ({ settings }: { settings: SiteSettings }) => {
  const { licence, officeAddress, email, phoneDisplay } = settings;
  const city = cityOf(officeAddress);
  const lead = [licence ? "Government-licensed trekking agency" : "", city].filter(Boolean).join(" · ");
  const reach = [email, phoneDisplay && `${phoneDisplay} (WhatsApp, Viber)`].filter(Boolean).join(" · ");
  if (!lead && !reach) return null;

  return (
    <div className="bg-night text-[13px] leading-[1.4] font-medium text-on-night-muted print:hidden">
      <div className="wrap flex flex-wrap justify-between gap-x-4 gap-y-1.5 py-2.5">
        {lead && <span>{lead}</span>}
        {reach && <span className="max-[799px]:hidden">{reach}</span>}
      </div>
    </div>
  );
};
