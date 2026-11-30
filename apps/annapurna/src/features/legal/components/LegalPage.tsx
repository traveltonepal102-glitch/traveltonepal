import { appEnvironment } from "@ttn/config/appEnvironment";
import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import { isSectionHeading } from "@ttn/ui/lib/legalText";
import type { LegalBlock } from "@ttn/ui/lib/legalText";
import type { RichTextBlock } from "@ttn/ui/lib/richText";
import type { ReactNode } from "react";

import { JsonLd } from "@/components/shared/JsonLd";
import { RichText } from "@/components/shared/RichText";
import { outlineButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { LEGAL_WORDS } from "../legalWords";
import { legalJsonLd } from "../seo";
import type { LegalDoc } from "../types";
import { LegalHeader } from "./LegalHeader";
import { LegalSidebar } from "./LegalSidebar";

/** The text's blocks; `lang` when the text is in another language than the page (not translated yet). */
const Blocks = ({ blocks, lang }: { blocks: readonly LegalBlock[]; lang?: string }) => (
  <RichText doc={{ type: "doc", content: blocks.filter((block): block is RichTextBlock => !isSectionHeading(block)) }} lang={lang} className="flex flex-col gap-3 text-base leading-7" />
);

type LegalPageProps = {
  doc: LegalDoc;
  /** Shown above the sections, e.g. the choices on the Cookie settings page. */
  children?: ReactNode;
};

/** A legal page: title band, side menu and the numbered document (from Pages › Legal pages), at the page's language's addresses. */
export const LegalPage = async ({ doc, children }: LegalPageProps) => {
  const language = await currentLanguage();
  const words = LEGAL_WORDS[language];
  // The text is in its own language while it isn't translated into the page's.
  const textLang = doc.language === language ? undefined : doc.language;
  return (
    <main id="main">
      <JsonLd data={legalJsonLd(doc, language)} />
      <LegalHeader doc={doc} language={language} />
      <div className="wrap grid items-start gap-8 pt-8 pb-16 lg:grid-cols-[260px_minmax(0,1fr)]">
        <LegalSidebar doc={doc} language={language} />
        <article className="flex min-w-0 flex-col gap-7">
          {/* For the owner only: never shown to visitors. */}
          {appEnvironment() !== "production" && doc.ownerNote && (
            <p className="rounded-[10px] border border-solid border-cream-line bg-cream px-4 py-3 text-[15px] leading-5.5 text-cream-ink print:hidden">
              <strong className="font-semibold">{words.ownerNote}</strong> {doc.ownerNote}
            </p>
          )}
          {children}
          {doc.lead.length > 0 && <Blocks blocks={doc.lead} lang={textLang} />}
          {doc.sections.map((section, index) => (
            <section key={section.id} id={section.id} lang={textLang} aria-labelledby={`${section.id}-h`} className="flex flex-col gap-2.5">
              <h2 id={`${section.id}-h`} className="flex items-baseline gap-2.5 text-[22px]! leading-7! max-md:text-xl! max-md:leading-6.5!">
                <span className="flex-none text-base text-navy">{index + 1}.</span>
                {section.heading}
              </h2>
              <Blocks blocks={section.blocks} />
            </section>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] bg-cloud px-5 py-4.5 print:hidden">
            <p className="flex flex-col">
              <span className="font-semibold text-ink">{words.questionTitle}</span>
              <span className="text-[15px] leading-5.5">{words.questionText}</span>
            </p>
            <div className="actions">
              <a href={getEmailUrl({ subject: words.emailSubject(doc.title) })} rel="nofollow" className={outlineButton}>
                <TrailIcon name="mail" />
                {words.email}
              </a>
              <a href={getWhatsAppUrl(words.whatsAppMessage(doc.title))} rel="nofollow" className={whatsAppButton}>
                <WhatsAppLogo />
                WhatsApp
              </a>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
};
