import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";

import { buttonClass } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";

import { legalPage } from "../legalPages";
import type { LegalDoc } from "../types";

/** The tint box at the end of a legal page (design: "Questions about these terms?"): its question and the ways to ask, each only with its detail in Site settings. */
export const LegalQuestions = async ({ doc }: { doc: LegalDoc }) => {
  const question = legalPage(doc.slug).question;
  const { phoneDisplay, email } = await getSiteSettings();
  const hasWhatsApp = Boolean(question?.hasWhatsApp && phoneDisplay);
  if (!question || (!hasWhatsApp && !email)) return null;

  return (
    <aside aria-label={question.heading} className="card mt-8 flex flex-wrap items-center justify-between gap-3 border-tint-line bg-tint px-5 py-4.5 print:hidden">
      <p>
        <strong className="font-bold text-night">{question.heading}</strong> <span className="text-muted">{question.text}</span>
      </p>
      <p className="flex flex-wrap gap-2">
        {hasWhatsApp && (
          <a href={getWhatsAppUrl(`Hello! I have a question about your ${doc.title.toLowerCase()}.`)} target="_blank" rel="nofollow noopener" className={buttonClass("whatsapp", "small")}>
            <WhatsAppLogo size={16} />
            WhatsApp
          </a>
        )}
        {email && (
          <a href={getEmailUrl({ subject: `Question about: ${doc.title}` })} rel="nofollow" className={buttonClass("outline", "small")}>
            {hasWhatsApp ? "Email" : "Email us"}
          </a>
        )}
      </p>
    </aside>
  );
};
