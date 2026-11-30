import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import type { SiteSettings } from "@/features/site-settings/types";

import { FOOTER_HEADING, FOOTER_LINK, FOOTER_LIST } from "./footerStyles";
import { FOOTER_WORDS } from "./footerWords";

type FooterContactProps = Pick<SiteSettings, "officeAddress" | "licence" | "email" | "phoneDisplay"> & { language: SiteLanguage };

/** The footer's "Contact" column (design: footer): WhatsApp, email, the office and the licence, all from Site settings; each is left out while blank. */
export const FooterContact = ({ officeAddress, licence, email, phoneDisplay, language }: FooterContactProps) => {
  if (!email && !phoneDisplay && !officeAddress && !licence) return null;
  const words = FOOTER_WORDS[language];

  return (
    <div>
      <p className={FOOTER_HEADING}>{words.contact}</p>
      <ul className={FOOTER_LIST}>
        {phoneDisplay && (
          <li>
            <a href={getWhatsAppUrl()} target="_blank" rel="nofollow noopener" className={FOOTER_LINK}>
              <WhatsAppLogo size={16} />
              {words.whatsApp(phoneDisplay)}
            </a>
          </li>
        )}
        {email && (
          <li>
            <a href={getEmailUrl()} rel="nofollow" className={`${FOOTER_LINK} [overflow-wrap:anywhere]`}>
              {words.email(email)}
            </a>
          </li>
        )}
        {officeAddress && <li>{officeAddress}</li>}
        {licence && <li>{words.licence(licence)}</li>}
      </ul>
    </div>
  );
};
