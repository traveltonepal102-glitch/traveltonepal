import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { ContactContent } from "@ttn/site-data/contactContent";
import type { ReactNode } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";
import { SITE_NAME } from "@/lib/site";
import { viberUrl } from "@/lib/viber";

import { CONTACT_WORDS } from "../contactWords";

type WayProps = { href: string; title: string; note: string; value: string; icon: ReactNode; iconClassName: string; opensTab?: boolean };

/** One way to reach us: the whole card is the link (design: Contact, a.card). */
const Way = ({ href, title, note, value, icon, iconClassName, opensTab }: WayProps) => (
  <li className="flex">
    <a
      href={href}
      rel={opensTab ? "nofollow noopener" : "nofollow"}
      target={opensTab ? "_blank" : undefined}
      className="card flex w-full flex-col gap-2.5 p-6! text-ink no-underline transition-colors hover:border-ink hover:text-ink"
    >
      <span aria-hidden="true" className={`flex size-12 items-center justify-center rounded-sm ${iconClassName}`}>
        {icon}
      </span>
      <h2 className="text-[22px] leading-tight">{title}</h2>
      <span className="text-[15px] text-muted">{note}</span>
      <span className="font-bold text-rust [overflow-wrap:anywhere]">{value}</span>
    </a>
  </li>
);

/**
 * The ways to reach us (design: Contact, three cards): WhatsApp, Viber (the same number) and email from Site settings,
 * with the reply times from Pages › Contact. A way not filled in is left out, and so is the row with none.
 */
export const ContactWays = async ({ replyTimes }: { replyTimes: ContactContent["replyTimes"] }) => {
  const [{ phoneDisplay, phoneDigits, email }, { ways: words }] = await Promise.all([getSiteSettings(), localWords(CONTACT_WORDS)]);
  const viber = viberUrl(phoneDigits);
  if (!phoneDisplay && !email) return null;

  return (
    <ul aria-label={words.label} className="m-0 grid list-none gap-4 p-0 min-[800px]:grid-cols-3">
      {phoneDisplay && (
        <Way
          href={getWhatsAppUrl(words.whatsAppMessage)}
          opensTab
          title={words.whatsApp}
          note={replyTimes.whatsApp || words.whatsAppNote}
          value={phoneDisplay}
          icon={<WhatsAppLogo size={24} />}
          iconClassName="bg-rust text-snow"
        />
      )}
      {phoneDisplay && viber && (
        <Way href={viber} title={words.viber} note={words.viberNote} value={phoneDisplay} icon={<TrailIcon name="phone" size={24} />} iconClassName="bg-night text-on-night" />
      )}
      {email && (
        <Way
          href={getEmailUrl({ subject: words.emailSubject(SITE_NAME) })}
          title={words.email}
          note={replyTimes.email || words.emailNote}
          value={email}
          icon={<TrailIcon name="mail" size={24} />}
          iconClassName="bg-sand text-ink"
        />
      )}
    </ul>
  );
};
