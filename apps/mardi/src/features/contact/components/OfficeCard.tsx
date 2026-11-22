import { buttonClass } from "@/components/ui/buttonStyles";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";

import { CONTACT_SECTIONS } from "../sections";

/** "Our office" (design: the last card beside the form): the address from Site settings, how to find it and the way to Google Maps. Left out without an address. */
export const OfficeCard = async ({ directions }: { directions: string }) => {
  const { officeAddress, officeMap } = await getSiteSettings();
  if (!officeAddress) return null;

  return (
    <div id={CONTACT_SECTIONS.office} className="card px-5 py-4.5">
      <p className="eyebrow">Our office</p>
      <p className="mt-1.5 font-bold text-night">{officeAddress}</p>
      {directions && <p className="mt-1 text-small text-muted">{directions}</p>}
      {officeMap.url && (
        <a href={officeMap.url} target="_blank" rel="noopener noreferrer" className={`${buttonClass("outline", "small")} mt-2.5`}>
          Directions in Google Maps
        </a>
      )}
    </div>
  );
};
