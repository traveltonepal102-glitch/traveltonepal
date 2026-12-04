import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { legalPagesIn } from "../legalPages";
import { LAST_UPDATED, LEGAL_WORDS } from "../legalWords";
import type { LegalDoc } from "../types";

const PILL = "inline-flex min-h-11 items-center rounded-full border-[1.5px] border-solid px-4.5 text-[15px] leading-none font-semibold no-underline";

/** The top (design: Terms and the other legal boards): on charcoal, "Legal", the title, the intro with "Last updated", the legal pages as pills, then a band of slab. */
export const LegalHeader = ({ doc, language }: { doc: LegalDoc; language: SiteLanguage }) => {
  const words = LEGAL_WORDS[language];
  // The title and the intro are the text's (its own language while it isn't translated); the rest is the page's.
  const textLang = doc.language === language ? undefined : doc.language;
  return (
    <div className="bg-night text-on-night">
      <div className="wrap flex flex-col gap-3.5 pt-[clamp(40px,6vw,68px)] pb-7">
        <span className="eyebrow text-rose!">{words.eyebrow}</span>
        <h1 lang={textLang} className="max-w-205 text-on-night">
          {doc.title}
        </h1>
        {(doc.intro || doc.updated) && (
          <p lang={textLang} className="m-0 max-w-160 text-lead text-on-night-muted">
            {doc.intro}
            {doc.updated && LAST_UPDATED[doc.language](doc.updated)}
          </p>
        )}
        <nav aria-label={words.menuLabel} className="pt-2.5 print:hidden">
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {legalPagesIn(language).map((page) => {
              const isCurrent = page.slug === doc.slug;
              return (
                <li key={page.slug}>
                  <Link
                    href={page.path}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`${PILL} ${isCurrent ? "border-paper bg-paper text-night hover:text-night" : "border-muted bg-transparent text-on-night hover:border-on-night hover:text-snow"}`}
                  >
                    {page.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <div aria-hidden="true" className="slab h-10" />
    </div>
  );
};
