import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { ContactContent } from "@ttn/site-data/contactContent";
import type { ReactNode } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";
import { SITE_NAME } from "@/lib/site";

import { CONTACT_WORDS } from "../contactWords";

type WayProps = { href: string; isNewTab?: boolean; icon: ReactNode; title: string; note: string; className?: string };

/** A way to reach us as one link: its round icon, its name and how soon we reply. */
const Way = ({ href, isNewTab, icon, title, note, className = "" }: WayProps) => (
  <a href={href} {...(isNewTab ? { target: "_blank", rel: "nofollow noopener" } : { rel: "nofollow" })} className={`group flex items-center gap-3 text-text no-underline hover:text-text ${className}`}>
    {icon}
    <span>
      <strong className="block font-bold text-night group-hover:underline group-hover:underline-offset-3">{title}</strong>
      {note && <span className="text-fine text-muted">{note}</span>}
    </span>
  </a>
);

/** "Instant help" (design: the first card beside the form): WhatsApp and email, those filled in Site settings, with their reply times. */
export const ContactHelp = async ({ replyTimes }: { replyTimes: ContactContent["replyTimes"] }) => {
  const { phoneDisplay, email } = await getSiteSettings();
  if (!phoneDisplay && !email) return null;
  const words = (await localWords(CONTACT_WORDS)).help;

  return (
    <div className="card px-5 py-4.5">
      <p className="eyebrow">{words.eyebrow}</p>
      {phoneDisplay && (
        <Way
          href={getWhatsAppUrl(words.whatsAppMessage)}
          isNewTab
          className="mt-3"
          title={words.whatsApp}
          note={replyTimes.whatsApp}
          icon={
            <span aria-hidden="true" className="flex size-11 flex-none items-center justify-center rounded-full bg-wa text-snow">
              <WhatsAppLogo size={22} />
            </span>
          }
        />
      )}
      {email && (
        <Way
          href={getEmailUrl({ subject: words.emailSubject(SITE_NAME) })}
          className={phoneDisplay ? "mt-3 border-0 border-t border-solid border-rule-soft pt-3" : "mt-3"}
          title={words.email}
          note={replyTimes.email}
          icon={
            <span aria-hidden="true" className="icon-box size-11 rounded-full">
              <TrailIcon name="mail" size={20} />
            </span>
          }
        />
      )}
    </div>
  );
};
