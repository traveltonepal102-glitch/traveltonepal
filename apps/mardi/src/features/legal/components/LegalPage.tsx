import { appEnvironment } from "@ttn/config/appEnvironment";
import { isSectionHeading } from "@ttn/ui/lib/legalText";
import type { LegalBlock } from "@ttn/ui/lib/legalText";
import type { RichTextBlock } from "@ttn/ui/lib/richText";
import type { ReactNode } from "react";

import { JsonLd } from "@/components/shared/JsonLd";
import { RichText } from "@/components/shared/RichText";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { LEGAL_WORDS } from "../legalWords";
import { legalJsonLd } from "../seo";
import type { LegalDoc } from "../types";
import { LegalHeader } from "./LegalHeader";
import { LegalQuestions } from "./LegalQuestions";
import { LegalToc } from "./LegalToc";

/** The reading text (design: `.prose`, 17px on 1.75 here): a legal text's paragraphs, small headings, ticked lists and tables. */
const Blocks = ({ blocks }: { blocks: readonly LegalBlock[] }) => (
  <RichText doc={{ type: "doc", content: blocks.filter((block): block is RichTextBlock => !isSectionHeading(block)) }} className="flex flex-col gap-4 [&_h3]:mt-2" />
);

type LegalPageProps = {
  doc: LegalDoc;
  /** Shown above the text, in place of "On this page": the choices on the Cookie settings page. */
  children?: ReactNode;
};

/**
 * A legal page (from Pages › Legal pages; design: V2Terms, V2Cookies): the banner with its tabs, "On this page" beside
 * the numbered text and the question box; on Cookie settings the choices above the text instead of the contents.
 */
export const LegalPage = async ({ doc, children }: LegalPageProps) => {
  // The page's language: its address and the links around the text.
  const language = await currentLanguage();
  // The text is in its own language while it isn't translated into the page's.
  const textLang = doc.language === language ? undefined : doc.language;
  const hasToc = !children && doc.sections.length > 0;

  return (
    <main id="main">
      <JsonLd data={legalJsonLd(doc, language)} />
      <LegalHeader doc={doc} language={language} />
      <div className={`wrap grid items-start gap-x-12 gap-y-8 pt-8 pb-14 ${hasToc ? "lg:grid-cols-[260px_minmax(0,1fr)]" : ""}`}>
        {hasToc && <LegalToc sections={doc.sections} textLang={textLang} />}
        <article className={`min-w-0 leading-[1.75] [--text-measure:none] ${hasToc ? "max-w-190" : "max-w-205"}`}>
          {/* For the owner only: never shown to visitors. */}
          {appEnvironment() !== "production" && doc.ownerNote && (
            <p className="mb-6 rounded-[10px] border border-solid border-sun-line bg-sun-tint px-4 py-3 text-small text-sun-ink print:hidden">
              <strong className="font-bold">{LEGAL_WORDS[language].ownerNote}</strong> {doc.ownerNote}
            </p>
          )}
          {children && <div className="mb-8">{children}</div>}
          {doc.lead.length > 0 && (
            <div lang={textLang} className="mb-9">
              <Blocks blocks={doc.lead} />
            </div>
          )}
          <div className="flex flex-col gap-9">
            {doc.sections.map((section, index) => (
              <section key={section.id} id={section.id} lang={textLang} aria-labelledby={`${section.id}-h`} className="flex scroll-mt-6 flex-col gap-4">
                {/* Numbered beside the contents that number them; Cookie settings has none (design). */}
                <h2 id={`${section.id}-h`}>{hasToc ? `${index + 1}. ${section.heading}` : section.heading}</h2>
                <Blocks blocks={section.blocks} />
              </section>
            ))}
          </div>
          <LegalQuestions doc={doc} language={language} />
        </article>
      </div>
    </main>
  );
};
