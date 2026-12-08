import { appEnvironment } from "@ttn/config/appEnvironment";
import type { ReactNode } from "react";

import { JsonLd } from "@/components/shared/JsonLd";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { LEGAL_WORDS } from "../legalWords";
import { legalJsonLd } from "../seo";
import type { LegalDoc } from "../types";
import { LegalBlocks } from "./LegalBlocks";
import { LegalHeader } from "./LegalHeader";
import { LegalSections } from "./LegalSections";
import { LegalSidebar } from "./LegalSidebar";

type LegalPageProps = {
  doc: LegalDoc;
  /** Shown above the sections, e.g. the choices on the Cookie settings page. */
  children?: ReactNode;
};

/** A legal page (from Pages › Legal pages): the snow top with the four pages as tabs, the numbered text, and the aside beside it. */
export const LegalPage = async ({ doc, children }: LegalPageProps) => {
  // The page's language: its address and the words around the text.
  const language = await currentLanguage();
  const words = LEGAL_WORDS[language];
  // The text is in its own language while it isn't translated into the page's.
  const textLang = doc.language === language ? undefined : doc.language;
  return (
    <main id="main">
      <JsonLd data={legalJsonLd(doc, language)} />
      <LegalHeader doc={doc} language={language} />
      <div className="wrap grid items-start gap-x-14 gap-y-10 pt-10 pb-11 md:pt-14 md:pb-16 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="flex max-w-215 min-w-0 flex-col gap-9 [--text-measure:none]">
          {/* For the owner only: never shown to visitors. */}
          {appEnvironment() !== "production" && doc.ownerNote && (
            <p className="rounded-brand border border-solid border-rhodo-line bg-rhodo-tint px-4 py-3 text-[15px] leading-5.5 text-rhodo-deep print:hidden">
              <strong className="font-semibold">{words.ownerNote}</strong> {doc.ownerNote}
            </p>
          )}
          {children}
          {doc.lead.length > 0 && (
            <div lang={textLang}>
              <LegalBlocks blocks={doc.lead} />
            </div>
          )}
          <LegalSections doc={doc} textLang={textLang} />
        </article>
        <LegalSidebar doc={doc} language={language} />
      </div>
    </main>
  );
};
