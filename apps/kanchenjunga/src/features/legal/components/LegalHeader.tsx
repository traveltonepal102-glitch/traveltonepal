import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { routesOf } from "@/lib/routes";

import { legalPagesIn } from "../legalPages";
import { LAST_UPDATED, LEGAL_WORDS } from "../legalWords";
import type { LegalDoc } from "../types";

const TAB = "inline-flex min-h-11 items-center rounded-full border border-solid px-3.5 text-[15px] font-semibold no-underline";

/**
 * The top on snow (design: `legal_top`): the logo's K faint on the right, breadcrumb, "Legal", the title, its intro,
 * "Last updated", then the four legal pages as tabs. The words around the text are the page's language; the text
 * (title, intro, date) is its own while it isn't translated.
 */
export const LegalHeader = ({ doc, language }: { doc: LegalDoc; language: SiteLanguage }) => {
  const words = LEGAL_WORDS[language];
  const textLang = doc.language === language ? undefined : doc.language;
  return (
    <div className="relative overflow-hidden border-0 border-b border-solid border-line bg-snow">
      <span aria-hidden="true" className="absolute top-7.5 right-4 hidden aspect-605/855 w-40 bg-[url(/brand/k-mark-red.svg)] bg-contain bg-no-repeat opacity-7 sm:block md:right-15 md:w-57.5 print:hidden" />
      <div className="wrap relative pt-8 pb-10 md:pt-10">
        <div className="print:hidden">
          <Breadcrumbs items={[{ label: words.home, href: routesOf(language).home }, { label: doc.title }]} />
        </div>
        <p className="eyebrow eyebrow-peak mt-8 md:mt-10">{words.eyebrow}</p>
        <h1 lang={textLang} className="mt-4 max-w-225 lg:text-[54px]">
          {doc.title}
        </h1>
        {doc.intro && (
          <p lang={textLang} className="mt-4 max-w-180 text-[19px] leading-7.5 text-text">
            {doc.intro}
          </p>
        )}
        {doc.updated && (
          <p lang={textLang} className="mt-5 inline-flex items-center gap-2 rounded-full border border-solid border-line bg-white px-3.5 py-2 text-sm leading-5 font-semibold text-charcoal">
            <TrailIcon name="calendar" size={16} className="text-rhodo" />
            {LAST_UPDATED[doc.language](doc.updated)}
          </p>
        )}
        <nav aria-label={words.menuLabel} className="mt-9 print:hidden">
          <ul className="flex flex-wrap gap-1.5">
            {legalPagesIn(language).map((page) => {
              const isCurrent = page.slug === doc.slug;
              return (
                <li key={page.slug}>
                  <Link
                    href={page.path}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`${TAB} ${isCurrent ? "border-charcoal bg-charcoal text-white hover:text-white" : "border-line bg-white text-charcoal hover:bg-rhodo-tint hover:text-rhodo"}`}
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
