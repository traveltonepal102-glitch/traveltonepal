import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";

import { SocialIcon } from "@/components/ui/SocialIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import type { SiteSettings } from "@/features/site-settings/types";

const CONTACT_LINK = "inline-flex min-h-9 items-center gap-2 text-on-night no-underline hover:text-panda [overflow-wrap:anywhere]";

type FooterContactProps = Pick<SiteSettings, "officeAddress" | "officeHours" | "email" | "phoneDisplay" | "social">;

/** The footer's office, WhatsApp, email and social profiles, from Site settings; each is left out while blank. */
export const FooterContact = ({ officeAddress, officeHours, email, phoneDisplay, social }: FooterContactProps) => (
  <div className="flex flex-col gap-1">
    {officeAddress && (
      <p className="text-on-night">
        {officeAddress}
        {officeHours && <span className="block text-[13px] text-on-night-muted">{officeHours}</span>}
      </p>
    )}
    {phoneDisplay && (
      <a href={getWhatsAppUrl()} target="_blank" rel="nofollow noopener" className={CONTACT_LINK}>
        <WhatsAppLogo size={16} />
        WhatsApp {phoneDisplay}
      </a>
    )}
    {email && (
      <a href={getEmailUrl()} rel="nofollow" className={CONTACT_LINK}>
        {email}
      </a>
    )}
    {social.length > 0 && (
      <ul className="m-0 mt-2 flex list-none flex-wrap gap-2 p-0">
        {social.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="inline-flex size-11 items-center justify-center rounded-full border border-solid border-night-line text-on-night hover:border-panda hover:text-panda"
            >
              <SocialIcon label={link.label} />
            </a>
          </li>
        ))}
      </ul>
    )}
  </div>
);
