import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { routesOf } from "@/lib/routes";

import { legalPagesIn } from "../legalPages";
import { LAST_UPDATED, LEGAL_WORDS } from "../legalWords";
import type { LegalDoc } from "../types";

/**
 * Breadcrumb, title, intro and "Last updated"; on phones and tablets, the legal pages as tabs. The words around the text
 * are the page's language; the text (title, intro, date) is its own while it isn't translated.
 */
export const LegalHeader = ({ doc, language }: { doc: LegalDoc; language: SiteLanguage }) => {
  const words = LEGAL_WORDS[language];
  const textLang = doc.language === language ? undefined : doc.language;
  return (
    <div className="border-b border-solid border-line bg-stone">
      <div className="wrap flex flex-col gap-3 pt-5 pb-7">
        <div className="print:hidden">
          <Breadcrumbs items={[{ label: words.home, href: routesOf(language).home }, { label: words.legal }, { label: doc.title }]} />
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex max-w-190 flex-col gap-2">
            <span className="eyebrow">{words.eyebrow}</span>
            <h1 lang={textLang}>{doc.title}</h1>
            {doc.intro && <p lang={textLang}>{doc.intro}</p>}
          </div>
          {doc.updated && (
            <p lang={textLang} className="inline-flex flex-none items-center gap-1.5 text-sm leading-5 text-muted">
              <TrailIcon name="clock" size={16} />
              {LAST_UPDATED[doc.language](doc.updated)}
            </p>
          )}
        </div>
        <nav aria-label={words.menuLabel} className="overflow-x-auto pt-1.5 lg:hidden print:hidden">
          <ul className="flex gap-1.5">
            {legalPagesIn(language).map((page) => {
              const isCurrent = page.slug === doc.slug;
              return (
                <li key={page.slug} className="flex-none">
                  <Link
                    href={page.path}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`inline-flex min-h-10 items-center rounded-full border border-solid px-3.5 text-sm font-semibold no-underline ${isCurrent ? "border-forest bg-forest text-snow hover:text-snow" : "border-line bg-snow text-text"}`}
                  >
                    {page.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
};
