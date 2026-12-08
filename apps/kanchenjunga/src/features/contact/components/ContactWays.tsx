import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { ContactContent } from "@ttn/site-data/contactContent";
import type { ReactNode } from "react";

import { quietButton, whatsAppPill } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import type { SiteSettings } from "@/features/site-settings/types";
import { localWords } from "@/lib/i18n/localWords";
import { SITE_NAME } from "@/lib/site";

import { CONTACT_WORDS } from "../contactWords";

/** A phone receiver (the icon sprite has none yet), drawn like the sprite's line icons. */
const PhoneIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="trail-icon">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
);

type Way = { key: string; icon: ReactNode; isWhatsApp?: boolean; title: string; value: string; note: string; action: ReactNode };

const WayCard = ({ way }: { way: Way }) => (
  <li className="flex min-w-0 flex-col gap-3 rounded-lg bg-white p-6 shadow-raised md:p-7">
    <span aria-hidden="true" className={`inline-flex size-13 items-center justify-center rounded-full text-white ${way.isWhatsApp ? "bg-whatsapp" : "bg-rhodo"}`}>
      {way.icon}
    </span>
    <h2 className="mt-1.5 font-body! text-[13px]! leading-4.5! font-semibold! tracking-[0.18em] text-muted! uppercase">{way.title}</h2>
    <p className="text-[21px] leading-7 font-bold break-words text-charcoal">{way.value}</p>
    {way.note && (
      <p className="flex items-center gap-2 text-[15px] leading-5.5 text-muted">
        <span aria-hidden="true" className="size-2 flex-none rounded-full bg-whatsapp" />
        {way.note}
      </p>
    )}
    <div className="mt-auto pt-1.5 *:w-full">{way.action}</div>
  </li>
);

type ContactWaysProps = { settings: Pick<SiteSettings, "phoneDisplay" | "phoneDigits" | "email">; replyTimes: ContactContent["replyTimes"] };

/** WhatsApp, email and a call, each only with its detail in Site settings: three cards that overlap the dark top (design: Contact). */
export const ContactWays = async ({ settings, replyTimes }: ContactWaysProps) => {
  const { phoneDisplay, phoneDigits, email } = settings;
  const words = (await localWords(CONTACT_WORDS)).ways;
  const ways: Way[] = [
    ...(phoneDisplay
      ? [
          {
            key: "whatsapp",
            icon: <WhatsAppLogo size={26} />,
            isWhatsApp: true,
            title: words.whatsApp,
            value: phoneDisplay,
            note: replyTimes.whatsApp,
            action: (
              <a href={getWhatsAppUrl(words.whatsAppMessage)} target="_blank" rel="nofollow noopener" className={whatsAppPill}>
                <WhatsAppLogo />
                {words.openWhatsApp}
              </a>
            ),
          },
        ]
      : []),
    ...(email
      ? [
          {
            key: "email",
            icon: <TrailIcon name="mail" size={24} />,
            title: words.email,
            value: email,
            note: replyTimes.email,
            action: (
              <a href={getEmailUrl({ subject: words.emailSubject(SITE_NAME) })} rel="nofollow" className={quietButton}>
                <TrailIcon name="mail" />
                {words.writeEmail}
              </a>
            ),
          },
        ]
      : []),
    ...(phoneDigits
      ? [
          {
            key: "call",
            icon: <PhoneIcon size={24} />,
            title: words.call,
            value: phoneDisplay,
            note: words.callNote,
            action: (
              <a href={`tel:+${phoneDigits}`} className={quietButton}>
                <PhoneIcon size={18} />
                {words.callNow}
              </a>
            ),
          },
        ]
      : []),
  ];
  if (ways.length === 0) return null;

  return (
    <ul aria-label={words.label} className="wrap relative -mt-24 grid gap-5 md:grid-cols-3">
      {ways.map((way) => (
        <WayCard key={way.key} way={way} />
      ))}
    </ul>
  );
};
