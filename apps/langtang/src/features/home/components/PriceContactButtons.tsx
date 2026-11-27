import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";

import { outlineOnDarkButton, pandaButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";

/**
 * "Ask on WhatsApp" and "Send us an email" under the price facts (design: Home, "Price and dates"), then the number and
 * address from Site settings in small print. Each way is left out while it is blank in Settings.
 */
export const PriceContactButtons = async ({ trekName }: { trekName: string }) => {
  const { phoneDisplay, email } = await getSiteSettings();
  if (!phoneDisplay && !email) return null;
  const contactLine = [phoneDisplay && `WhatsApp ${phoneDisplay}`, email].filter(Boolean).join(" · ");

  return (
    <div className="flex flex-col gap-3">
      <div className="actions">
        {phoneDisplay && (
          <a href={getWhatsAppUrl(`Hello! I'd like to ask about the ${trekName}: dates and prices.`)} target="_blank" rel="nofollow noopener" className={`${pandaButton} min-h-12.5`}>
            <WhatsAppLogo />
            Ask on WhatsApp
          </a>
        )}
        {email && (
          <a href={getEmailUrl({ subject: `${trekName}: dates and prices` })} rel="nofollow" className={`${outlineOnDarkButton} min-h-12.5`}>
            <TrailIcon name="mail" size={18} />
            Send us an email
          </a>
        )}
      </div>
      <p className="text-[13px] text-on-night-muted">{contactLine}</p>
    </div>
  );
};
