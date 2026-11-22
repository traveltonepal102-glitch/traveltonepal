import Link from "next/link";

import { InnerPageBanner } from "@/components/shared/InnerPageBanner";

import { LEGAL_PAGES } from "../legalPages";
import type { LegalDoc } from "../types";

/** The top of a legal page (design: V2Terms): the banner with the title, intro and "Last updated", and the legal pages as tabs on its lower edge. */
export const LegalHeader = ({ doc }: { doc: LegalDoc }) => (
  <InnerPageBanner crumbs={[{ label: doc.title }]} title={doc.title} intro={doc.intro} isLegal>
    {doc.updated && <p className="mt-2.5 text-fine text-muted">Last updated {doc.updated}</p>}
    <nav aria-label="Legal pages" className="mt-4.5 flex gap-6 overflow-x-auto print:hidden">
      {LEGAL_PAGES.map((page) => {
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
