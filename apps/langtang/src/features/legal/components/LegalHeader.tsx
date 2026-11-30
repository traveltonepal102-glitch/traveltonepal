import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { legalPagesIn } from "../legalPages";
import { LAST_UPDATED, LEGAL_WORDS } from "../legalWords";
import type { LegalDoc } from "../types";
import { LegalStripe } from "./LegalStripe";

/** The top band (design: Legal): on Himalayan night, the eyebrow, the title, the intro with "Last updated", the legal pages as pills, and the tail stripe. */
export const LegalHeader = ({ doc, language }: { doc: LegalDoc; language: SiteLanguage }) => {
  const words = LEGAL_WORDS[language];
  // The title and the intro are the text's (its own language while it isn't translated); the rest is the page's.
  const textLang = doc.language === language ? undefined : doc.language;
  return (
    <div className="bg-night text-snow">
      <div className="wrap flex max-w-[1180px]! flex-col gap-3.5 pt-[clamp(48px,7vw,88px)] pb-[clamp(40px,6vw,72px)]">
        <span className="eyebrow text-amber!">{words.eyebrow}</span>
        <h1 lang={textLang} className="max-w-190 text-[clamp(36px,5vw,58px)]! leading-[1.04]! font-bold!">{doc.title}</h1>
        {(doc.intro || doc.updated) && (
          <p lang={textLang} className="max-w-160 text-lead text-on-night-muted">
            {doc.intro}
            {doc.updated && LAST_UPDATED[doc.language](doc.updated)}
          </p>
        )}
        <nav aria-label={words.menuLabel} className="mt-1.5 print:hidden">
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {legalPagesIn(language).map((page) => {
              const isCurrent = page.slug === doc.slug;
              return (
                <li key={page.slug}>
                  <Link
                    href={page.path}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center rounded-full border-[1.5px] border-solid px-4.5 text-[15px] font-bold no-underline ${
                      isCurrent ? "border-panda bg-panda text-ink hover:text-ink" : "border-night-line bg-night-raised text-snow hover:border-glacier hover:text-snow"
                    }`}
                  >
                    {page.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <LegalStripe />
    </div>
  );
};
