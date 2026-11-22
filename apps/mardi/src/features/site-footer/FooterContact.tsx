import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";

import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import type { SiteSettings } from "@/features/site-settings/types";

import { FOOTER_HEADING, FOOTER_LINK, FOOTER_LIST } from "./footerStyles";

type FooterContactProps = Pick<SiteSettings, "officeAddress" | "licence" | "email" | "phoneDisplay">;

/** The footer's "Contact" column (design: footer): WhatsApp, email, the office and the licence, all from Site settings; each is left out while blank. */
export const FooterContact = ({ officeAddress, licence, email, phoneDisplay }: FooterContactProps) => {
  if (!email && !phoneDisplay && !officeAddress && !licence) return null;

  return (
    <div>
      <p className={FOOTER_HEADING}>Contact</p>
      <ul className={FOOTER_LIST}>
        {phoneDisplay && (
          <li>
            <a href={getWhatsAppUrl()} target="_blank" rel="nofollow noopener" className={FOOTER_LINK}>
              <WhatsAppLogo size={16} />
              WhatsApp: {phoneDisplay}
            </a>
          </li>
        )}
        {email && (
          <li>
            <a href={getEmailUrl()} rel="nofollow" className={`${FOOTER_LINK} [overflow-wrap:anywhere]`}>
              Email: {email}
            </a>
          </li>
        )}
        {officeAddress && <li>{officeAddress}</li>}
        {licence && <li>Tourism licence {licence}</li>}
      </ul>
    </div>
  );
};
