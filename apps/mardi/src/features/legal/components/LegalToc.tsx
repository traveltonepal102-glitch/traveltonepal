"use client";

import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { useActiveSection } from "@/hooks/useActiveSection";
import { useWords } from "@/lib/i18n/useWords";

import { LEGAL_WORDS } from "../legalWords";
import type { LegalSection } from "../types";

type LegalTocProps = {
  sections: readonly Pick<LegalSection, "id" | "heading">[];
  /** The headings' language while the text isn't translated into the page's. */
  textLang?: SiteLanguage;
};

/** "On this page" beside the text (design: `.toc`): the numbered sections on a left hairline, the one being read on tint and in bold. Stays in view on wide screens. */
export const LegalToc = ({ sections, textLang }: LegalTocProps) => {
  const words = useWords(LEGAL_WORDS);
  const { active, jumpTo } = useActiveSection(sections.map((section) => section.id));

  return (
    <nav aria-labelledby="legal-toc-h" className="lg:sticky lg:top-4 print:hidden">
      <p id="legal-toc-h" className="eyebrow px-3 pb-2">
        {words.onThisPage}
      </p>
      <ol lang={textLang}>
        {sections.map((section, index) => {
          const isActive = section.id === active;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => jumpTo(section.id)}
                className={`flex min-h-11 items-center border-0 border-l-2 border-solid px-3 py-2 text-[15px] leading-[1.4] no-underline ${isActive ? "border-forest bg-tint font-bold text-night hover:text-night" : "border-rule text-text-soft hover:border-tint-line hover:text-night"}`}
              >
                {index + 1}. {section.heading}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
