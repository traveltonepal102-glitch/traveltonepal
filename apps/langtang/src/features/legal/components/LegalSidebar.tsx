import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { routesOf } from "@/lib/routes";

import { LEGAL_WORDS } from "../legalWords";
import type { LegalDoc } from "../types";
import { LegalToc } from "./LegalToc";

/** The side column (design: Legal): "On this page", which stays in view on wide screens, and the question card. */
export const LegalSidebar = ({ doc, language }: { doc: LegalDoc; language: SiteLanguage }) => {
  const words = LEGAL_WORDS[language];
  return (
    <aside aria-label={words.asideLabel} className="flex flex-[1_1_240px] flex-col gap-4 min-[900px]:sticky min-[900px]:top-24 print:hidden">
      {doc.sections.length > 0 && <LegalToc sections={doc.sections} label={words.onThisPage} />}
      <div className="flex flex-col gap-2 rounded-lg bg-mist px-5 py-4.5 text-[15px] text-night">
        <strong>{words.questionTitle}</strong>
        <span>{words.questionText}</span>
        <Link href={routesOf(language).contact} className="font-bold text-glacier-deep">
          {words.contactUs}
        </Link>
      </div>
    </aside>
  );
};
