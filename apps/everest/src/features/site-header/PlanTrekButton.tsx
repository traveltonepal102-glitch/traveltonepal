import { getWhatsAppUrl } from "@ttn/config/contact";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { primaryButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { CONTACT_SECTIONS } from "@/features/contact/sections";
import { routesOf } from "@/lib/routes";

import { NAV_WORDS } from "./navWords";

type PlanTrekButtonProps = {
  hasWhatsApp: boolean;
  /** The page's language: the contact form's address in it. */
  language: SiteLanguage;
  className?: string;
};

/** "Trek planen": opens WhatsApp, in WhatsApp's green with its logo; with no number in Site settings, the contact form. */
export const PlanTrekButton = ({ hasWhatsApp, language, className = "" }: PlanTrekButtonProps) => {
  const words = NAV_WORDS[language];
  return hasWhatsApp ? (
    <a href={getWhatsAppUrl(words.planMessage)} target="_blank" rel="nofollow noopener" className={`${whatsAppButton} whitespace-nowrap ${className}`}>
      <WhatsAppLogo />
      {words.planTrek}
    </a>
  ) : (
    <Link href={`${routesOf(language).contact}#${CONTACT_SECTIONS.plan}`} className={`${primaryButton} whitespace-nowrap ${className}`}>
      {words.planTrek}
    </Link>
  );
};
