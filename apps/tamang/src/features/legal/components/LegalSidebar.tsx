import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { routesOf } from "@/lib/routes";

import { LEGAL_WORDS } from "../legalWords";
import type { LegalDoc } from "../types";
import { LegalToc } from "./LegalToc";

/** The side column (design: the legal boards): "On this page", which stays in view from 1100px wide, and the question box. */
export const LegalSidebar = ({ doc, language }: { doc: LegalDoc; language: SiteLanguage }) => {
  const words = LEGAL_WORDS[language];
  return (
    <aside aria-label={words.asideLabel} className="flex max-w-75 flex-[1_1_240px] flex-col gap-4 max-[1099px]:max-w-none min-[1100px]:sticky min-[1100px]:top-5 print:hidden">
      {doc.sections.length > 0 && <LegalToc sections={doc.sections} label={words.onThisPage} />}
      <div className="flex flex-col gap-1.5 rounded-md bg-sand px-5 py-4.5 text-[15px] leading-[1.65]">
        <strong className="font-display text-lg leading-[1.3] font-semibold text-ink">{words.questionTitle}</strong>
        <span className="text-muted">{words.questionText}</span>
        <Link href={routesOf(language).contact} className="self-start font-bold">
          {words.contactUs}
        </Link>
      </div>
    </aside>
  );
};
