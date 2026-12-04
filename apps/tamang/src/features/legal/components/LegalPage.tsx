import { appEnvironment } from "@ttn/config/appEnvironment";
import { isSectionHeading } from "@ttn/ui/lib/legalText";
import type { LegalBlock } from "@ttn/ui/lib/legalText";
import type { RichTextBlock } from "@ttn/ui/lib/richText";
import type { ReactNode } from "react";

import { JsonLd } from "@/components/shared/JsonLd";
import { RichText } from "@/components/shared/RichText";
import { PlanBand } from "@/features/home/components/PlanBand";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { LEGAL_WORDS } from "../legalWords";
import { legalJsonLd } from "../seo";
import type { LegalDoc } from "../types";
import { LegalHeader } from "./LegalHeader";
import { LegalSidebar } from "./LegalSidebar";

const Blocks = ({ blocks }: { blocks: readonly LegalBlock[] }) => (
  <RichText doc={{ type: "doc", content: blocks.filter((block): block is RichTextBlock => !isSectionHeading(block)) }} className="flex max-w-165 flex-col gap-2.5" />
);

/** "01", "02"… (design: the section's number in clay). */
const sectionNumber = (index: number) => String(index + 1).padStart(2, "0");

type LegalPageProps = {
  doc: LegalDoc;
  /** After the sections, e.g. the cookie choices on the Cookies page. */
  children?: ReactNode;
};

/**
 * A legal page (design: Terms, Privacy, Cookies, Impressum): the charcoal top, then "On this page" and the question box
 * beside the numbered sections, the company's name and details from Site settings, and the plan band. The text comes
 * from Pages › Legal pages.
 */
export const LegalPage = async ({ doc, children }: LegalPageProps) => {
  // The page's language: its address and the words around the text.
  const language = await currentLanguage();
  const words = LEGAL_WORDS[language];
  // The text is in its own language while it isn't translated into the page's.
  const textLang = doc.language === language ? undefined : doc.language;
  return (
    <>
      <main id="main">
        <JsonLd data={legalJsonLd(doc, language)} />
        <LegalHeader doc={doc} language={language} />
        <div className="wrap flex flex-wrap items-start gap-10 pt-11 pb-20">
          <LegalSidebar doc={doc} language={language} />
          <article className="flex min-w-0 flex-[999_1_600px] flex-col gap-2">
            {/* For the owner only: never shown to visitors. */}
            {appEnvironment() !== "production" && doc.ownerNote && (
              <p role="note" className="m-0 mb-5 flex max-w-none gap-3.5 rounded-md border-[1.5px] border-solid border-rust bg-snow px-5 py-4 text-[15px] print:hidden">
                <strong className="flex-none text-rust">{words.ownerNote}</strong>
                <span>{doc.ownerNote}</span>
              </p>
            )}
            {doc.lead.length > 0 && (
              <div lang={textLang} className="pb-6">
                <Blocks blocks={doc.lead} />
              </div>
            )}
            {doc.sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                lang={textLang}
                aria-labelledby={`${section.id}-h`}
                className="flex scroll-mt-5 flex-wrap gap-x-8 gap-y-2 border-0 border-t border-solid border-line py-6.5"
              >
                <h2 id={`${section.id}-h`} className="m-0 flex flex-[1_1_220px] items-baseline gap-3.5 text-[22px]! leading-[1.3]!">
                  <span className="font-light text-rust">{sectionNumber(index)}</span>
                  <span>{section.heading}</span>
                </h2>
                <div className="min-w-0 flex-[999_1_380px]">
                  <Blocks blocks={section.blocks} />
                </div>
              </section>
            ))}
            {children && <div className="flex flex-col gap-4 pt-3">{children}</div>}
            {(doc.company.name || doc.company.details.length > 0) && (
              <p lang={textLang} className="card m-0 mt-6 flex max-w-none flex-col gap-1">
                <strong className="font-display text-xl leading-[1.3] font-semibold text-ink">{doc.company.name}</strong>
                {doc.company.details.length > 0 && <span className="text-[15px] text-muted">{doc.company.details.join(" · ")}</span>}
              </p>
            )}
          </article>
        </div>
      </main>
      <PlanBand />
    </>
  );
};
