import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { ContactContent } from "@ttn/site-data/contactContent";
import type { ReactNode } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { SITE_NAME } from "@/lib/site";

import { CONTACT_SECTIONS } from "../sections";

type WayProps = { title: string; icon: ReactNode; iconClassName: string; className: string; children: ReactNode };

const Way = ({ title, icon, iconClassName, className, children }: WayProps) => (
  <li className={`flex flex-col gap-3 rounded-lg p-6 ${className}`}>
    <span aria-hidden="true" className={`flex size-12 items-center justify-center rounded-full ${iconClassName}`}>
      {icon}
    </span>
    <h2 className="text-[22px]!">{title}</h2>
    {children}
  </li>
);

/**
 * The ways to reach us (design: Contact, three cards): WhatsApp on panda orange, email and the office, from Site
 * settings with the reply times from Pages › Contact. A way not filled in is left out, and so is the row with none.
 */
export const ContactWays = async ({ replyTimes }: { replyTimes: ContactContent["replyTimes"] }) => {
  const { phoneDisplay, email, officeAddress, officeHours, officeMap } = await getSiteSettings();
  if (!phoneDisplay && !email && !officeAddress) return null;

  return (
    <section aria-label="Ways to reach us" className="pb-[clamp(40px,6vw,64px)]">
      <ul className="wrap m-0 grid list-none gap-4 sm:grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))]">
        {phoneDisplay && (
          <Way title="WhatsApp, the fastest" icon={<WhatsAppLogo size={24} />} iconClassName="bg-ink text-panda" className="bg-panda text-ink">
            <p className="font-display text-2xl font-extrabold">{phoneDisplay}</p>
            {replyTimes.whatsApp && <p className="text-[15px]">{replyTimes.whatsApp}</p>}
            <a
              href={getWhatsAppUrl("Hello! I'd like to ask about a trek.")}
              target="_blank"
              rel="nofollow noopener"
              className="inline-flex min-h-12 items-center gap-2.5 self-start rounded-md bg-ink px-5 font-bold text-snow no-underline hover:bg-night hover:text-snow"
            >
              <WhatsAppLogo size={18} />
              Chat on WhatsApp
            </a>
          </Way>
        )}
        {email && (
          <Way title="Email" icon={<TrailIcon name="mail" size={24} />} iconClassName="bg-mist text-glacier-deep" className="border border-solid border-line bg-snow">
            <a href={getEmailUrl({ subject: `Question for ${SITE_NAME}` })} rel="nofollow" className="text-lg font-bold text-ink [overflow-wrap:anywhere] hover:text-rust">
              {email}
            </a>
            <p className="text-[15px] text-muted">{replyTimes.email || "Best for long questions, group trips and documents."}</p>
          </Way>
        )}
        {officeAddress && (
          <Way title="Our office" icon={<TrailIcon name="pin" size={24} />} iconClassName="bg-fur text-mahogany" className="border border-solid border-line bg-snow">
            {officeMap.url ? (
              <a href={officeMap.url} target="_blank" rel="noopener noreferrer" className="font-bold text-ink hover:text-rust">
                {officeAddress}
              </a>
            ) : (
              <p className="font-bold">{officeAddress}</p>
            )}
            {(officeHours || officeMap.embedUrl || officeMap.url) && (
              <p className="text-[15px] text-muted">
                {officeHours && `Open ${officeHours}. `}
                {(officeMap.embedUrl || officeMap.url) && (
                  <a href={`#${CONTACT_SECTIONS.office}`} className="text-glacier-deep">
                    See it on the map
                  </a>
                )}
              </p>
            )}
          </Way>
        )}
      </ul>
    </section>
  );
};
