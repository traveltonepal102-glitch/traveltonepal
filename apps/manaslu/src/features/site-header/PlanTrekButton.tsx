import { getWhatsAppUrl } from "@ttn/config/contact";
import Link from "next/link";

import { outlineOnDarkButton, primaryButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { CONTACT_SECTIONS } from "@/features/contact/sections";
import { localRoutes } from "@/lib/i18n/currentLanguage";
import { localWords } from "@/lib/i18n/localWords";

import { NAV_WORDS } from "./navWords";

type PlanTrekButtonProps = {
  hasWhatsApp: boolean;
  /** On the dark green header: WhatsApp's green, or an outline for the contact form. */
  isOnDark?: boolean;
  className?: string;
};

/** "Plan my trek": opens WhatsApp with the logo on it; with no number in Site settings, the contact form. */
export const PlanTrekButton = async ({ hasWhatsApp, isOnDark = false, className = "" }: PlanTrekButtonProps) => {
  const words = await localWords(NAV_WORDS);
  return hasWhatsApp ? (
    <a href={getWhatsAppUrl(words.planMessage)} rel="nofollow" className={`${isOnDark ? whatsAppButton : primaryButton} whitespace-nowrap ${className}`}>
      <WhatsAppLogo />
      {words.planTrek}
    </a>
  ) : (
    <Link href={`${(await localRoutes()).contact}#${CONTACT_SECTIONS.plan}`} className={`${isOnDark ? outlineOnDarkButton : primaryButton} whitespace-nowrap ${className}`}>
      {words.planTrek}
    </Link>
  );
};
