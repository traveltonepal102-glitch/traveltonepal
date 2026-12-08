import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import type { SiteSettings } from "@/features/site-settings/types";

import { FOOTER_HEADING, FOOTER_LINK } from "./footerStyles";
import { FOOTER_WORDS } from "./footerWords";

const ICON = "mt-0.5 flex-none text-on-charcoal-label";

type FooterContactProps = Pick<SiteSettings, "officeAddress" | "officeHours" | "email" | "phoneDisplay"> & { language: SiteLanguage };

/** The footer's Contact column (design: Footer): WhatsApp, email, the office and its hours, from Site settings; each is left out while blank. */
export const FooterContact = ({ language, officeAddress, officeHours, email, phoneDisplay }: FooterContactProps) => {
  if (!officeAddress && !officeHours && !email && !phoneDisplay) return null;
  return (
    <div>
      <h2 className={FOOTER_HEADING}>{FOOTER_WORDS[language].contact}</h2>
      <ul className="m-0 flex list-none flex-col gap-3 p-0 text-white/88">
        {phoneDisplay && (
          <li className="flex gap-2.5">
            <span className={`${ICON} text-on-charcoal-whatsapp`}>
              <WhatsAppLogo size={18} />
            </span>
            <a href={getWhatsAppUrl()} target="_blank" rel="nofollow noopener" className={FOOTER_LINK}>
              WhatsApp {phoneDisplay}
            </a>
          </li>
        )}
        {email && (
          <li className="flex gap-2.5">
            <TrailIcon name="mail" size={18} className={ICON} />
            <a href={getEmailUrl()} rel="nofollow" className={`${FOOTER_LINK} [overflow-wrap:anywhere]`}>
              {email}
            </a>
          </li>
        )}
        {officeAddress && (
          <li className="flex gap-2.5">
            <TrailIcon name="pin" size={18} className={ICON} />
            {officeAddress}
          </li>
        )}
        {officeHours && (
          <li className="flex gap-2.5">
            <TrailIcon name="clock" size={18} className={ICON} />
            {officeHours}
          </li>
        )}
      </ul>
    </div>
  );
};
