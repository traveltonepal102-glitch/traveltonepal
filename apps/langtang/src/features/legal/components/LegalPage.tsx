import { appEnvironment } from "@ttn/config/appEnvironment";
import { isSectionHeading } from "@ttn/ui/lib/legalText";
import type { LegalBlock } from "@ttn/ui/lib/legalText";
import type { RichTextBlock } from "@ttn/ui/lib/richText";
import Link from "next/link";
import type { ReactNode } from "react";

import { JsonLd } from "@/components/shared/JsonLd";
import { RichText } from "@/components/shared/RichText";
import { pandaButton } from "@/components/ui/buttonStyles";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import { LEGAL_WORDS } from "../legalWords";
import { legalJsonLd } from "../seo";
import type { LegalDoc } from "../types";
import { LegalHeader } from "./LegalHeader";
import { LegalSidebar } from "./LegalSidebar";

const Blocks = ({ blocks }: { blocks: readonly LegalBlock[] }) => (
  <RichText doc={{ type: "doc", content: blocks.filter((block): block is RichTextBlock => !isSectionHeading(block)) }} className="flex max-w-160 flex-col gap-2.5" />
);

type LegalPageProps = {
  doc: LegalDoc;
  /** Shown above the sections, e.g. the choices on the Cookie settings page. */
  children?: ReactNode;
};

/**
 * A legal page (design: Legal): the night top band, then "On this page" beside the numbered sections (each heading in a
 * column of its own on wide screens) and the company card from Site settings. The text comes from Pages › Legal pages.
 */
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
      <div className="wrap flex max-w-[1180px]! flex-wrap items-start gap-10 pt-12 pb-22">
        <LegalSidebar doc={doc} language={language} />
        <article className="flex min-w-0 flex-[999_1_600px] flex-col gap-10">
          {/* For the owner only: never shown to visitors. */}
          {appEnvironment() !== "production" && doc.ownerNote && (
            <p className="rounded-md bg-fur px-5 py-4 text-[15px] print:hidden">
              <strong className="text-mahogany">{words.ownerNote}</strong> {doc.ownerNote}
            </p>
          )}
          {children}
          {doc.lead.length > 0 && (
            <div lang={textLang}>
              <Blocks blocks={doc.lead} />
            </div>
          )}
          {doc.sections.length > 0 && (
            <div lang={textLang} className="border-0 border-t border-solid border-line">
              {doc.sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-h`}
                  className="flex flex-wrap gap-x-8 gap-y-2 border-0 border-b border-solid border-line py-5.5"
                >
                  <h2 id={`${section.id}-h`} className="m-0 flex-[1_1_200px] text-xl! leading-tight! font-bold!">
                    {index + 1}. {section.heading}
                  </h2>
                  <div className="min-w-0 flex-[999_1_380px]">
                    <Blocks blocks={section.blocks} />
                  </div>
                </section>
              ))}
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-night p-[clamp(22px,3vw,32px)] text-snow">
            <span lang={textLang} className="flex flex-col gap-1">
              <strong className="font-display text-2xl">{doc.company.name}</strong>
              {doc.company.details.length > 0 && <span className="text-[15px] text-on-night-muted">{doc.company.details.join(" · ")}</span>}
            </span>
            <Link href={routesOf(language).contact} className={pandaButton}>
              {words.contactUs}
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
};
