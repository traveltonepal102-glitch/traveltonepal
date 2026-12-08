import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { quietButton, whatsAppPill } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";

import { LEGAL_WORDS } from "../legalWords";
import type { LegalDoc } from "../types";
import { LegalToc } from "./LegalToc";
import { PrintButton } from "./PrintButton";

/**
 * Beside the text, in view while reading (design: the legal boards' aside): "On this page", then "Questions about this
 * page?" with the email address and WhatsApp from Site settings (each only when typed there), and "Download as PDF".
 * On a phone it follows the text, without the contents list.
 */
export const LegalSidebar = async ({ doc, language }: { doc: LegalDoc; language: SiteLanguage }) => {
  const { phoneDisplay, email } = await getSiteSettings();
  const words = LEGAL_WORDS[language];
  const textLang = doc.language === language ? undefined : doc.language;

  return (
    <aside aria-label={words.aboutPage} className="flex flex-col gap-4 lg:sticky lg:top-6 lg:max-h-[calc(100dvh-48px)] lg:overflow-y-auto lg:[scrollbar-width:thin] print:hidden">
      {doc.sections.length > 0 && (
        <div className="hidden lg:block">
          <LegalToc label={words.onThisPage} sections={doc.sections} textLang={textLang} />
        </div>
      )}
      {(phoneDisplay || email) && (
        <section aria-labelledby="legal-questions-h" className="flex flex-col gap-1.5 rounded-lg bg-snow p-5.5">
          <h2 id="legal-questions-h" className="text-[17px] leading-6">
            {words.questionTitle}
          </h2>
          <p className="text-[15px] leading-5.5 text-muted">
            {email ? (
              <>
                {words.writeTo}{" "}
                <a href={getEmailUrl({ subject: words.emailSubject(doc.title) })} rel="nofollow" className="font-semibold break-all">
                  {email}
                </a>
                {phoneDisplay ? ` ${words.orWhatsApp}` : "."}
              </>
            ) : (
              words.askOnWhatsApp
            )}
          </p>
          {phoneDisplay && (
            <a href={getWhatsAppUrl(words.whatsAppMessage(doc.title))} target="_blank" rel="nofollow noopener" className={`${whatsAppPill} mt-2 self-start`}>
              <WhatsAppLogo />
              WhatsApp
            </a>
          )}
        </section>
      )}
      <PrintButton label={words.download} className={`${quietButton} self-start`} />
    </aside>
  );
};
