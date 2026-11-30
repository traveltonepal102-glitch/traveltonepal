import { getWhatsAppUrl } from "@ttn/config/contact";
import Link from "next/link";

import { primaryButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { CONTACT_SECTIONS } from "@/features/contact/sections";
import { localRoutes } from "@/lib/i18n/currentLanguage";
import { localWords } from "@/lib/i18n/localWords";

import { NAV_WORDS } from "./navWords";

type PlanTrekButtonProps = { hasWhatsApp: boolean; className?: string };

/** "Plan my trek": opens WhatsApp with the logo on it; with no number in Site settings, the contact form in the page's language. */
export const PlanTrekButton = async ({ hasWhatsApp, className = "" }: PlanTrekButtonProps) => {
  const words = await localWords(NAV_WORDS);
  return hasWhatsApp ? (
    <a href={getWhatsAppUrl(words.planMessage)} rel="nofollow" className={`${whatsAppButton} whitespace-nowrap ${className}`}>
      <WhatsAppLogo />
      {words.planTrek}
    </a>
  ) : (
    <Link href={`${(await localRoutes()).contact}#${CONTACT_SECTIONS.plan}`} className={`${primaryButton} whitespace-nowrap ${className}`}>
      {words.planTrek}
    </Link>
  );
};
