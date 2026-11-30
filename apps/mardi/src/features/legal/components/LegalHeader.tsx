import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { InnerPageBanner } from "@/components/shared/InnerPageBanner";
import { routesOf } from "@/lib/routes";

import { legalPagesIn } from "../legalPages";
import { LAST_UPDATED, LEGAL_WORDS } from "../legalWords";
import type { LegalDoc } from "../types";

/** The top of a legal page (design: V2Terms): the banner with the title, intro and "Last updated", and the legal pages as tabs on its lower edge. */
export const LegalHeader = ({ doc, language }: { doc: LegalDoc; language: SiteLanguage }) => {
  // The text, its title and its date are in their own language while the page isn't translated into the page's.
  const textLang = doc.language === language ? undefined : doc.language;
  return (
    <InnerPageBanner homeHref={routesOf(language).home} crumbs={[{ label: doc.title }]} title={doc.title} intro={doc.intro} textLang={textLang} isLegal>
      {doc.updated && (
        <p lang={textLang} className="mt-2.5 text-fine text-muted">
          {LAST_UPDATED[doc.language](doc.updated)}
        </p>
      )}
      <nav aria-label={LEGAL_WORDS[language].menuLabel} className="mt-4.5 flex gap-6 overflow-x-auto print:hidden">
        {legalPagesIn(language).map((page) => {
          const isCurrent = page.slug === doc.slug;
          return (
            <Link
              key={page.slug}
              href={page.path}
              aria-current={isCurrent ? "page" : undefined}
              className={`inline-flex min-h-11 flex-none items-center border-0 border-b-3 border-solid text-[15px] leading-5 font-bold whitespace-nowrap no-underline ${isCurrent ? "border-forest text-night hover:text-night" : "border-transparent text-label hover:text-night"}`}
            >
              {page.label}
            </Link>
          );
        })}
      </nav>
    </InnerPageBanner>
  );
};
