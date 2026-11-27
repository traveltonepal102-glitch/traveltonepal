import Link from "next/link";

import { ROUTES } from "@/lib/routes";

import type { LegalDoc } from "../types";
import { LegalToc } from "./LegalToc";

/** The side column (design: Legal): "On this page", which stays in view on wide screens, and the question card. */
export const LegalSidebar = ({ doc }: { doc: LegalDoc }) => (
  <aside aria-label="Contents and questions" className="flex flex-[1_1_240px] flex-col gap-4 min-[900px]:sticky min-[900px]:top-24 print:hidden">
    {doc.sections.length > 0 && <LegalToc sections={doc.sections} />}
    <div className="flex flex-col gap-2 rounded-lg bg-mist px-5 py-4.5 text-[15px] text-night">
      <strong>A question about this page?</strong>
      <span>Ask us before you book. We would rather explain than surprise you.</span>
      <Link href={ROUTES.contact} className="font-bold text-glacier-deep">
        Contact us
      </Link>
    </div>
  </aside>
);
