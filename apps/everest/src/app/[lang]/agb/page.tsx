import { LegalPage } from "@/features/legal/components/LegalPage";
import { legalMetadata } from "@/features/legal/seo";
import { getLegalDoc } from "@/features/legal/services/legalRepository";
import { requireInLanguage, withLanguageVersions } from "@/features/page-versions/languageVersions";
import { PageSchemasJsonLd } from "@/features/site-pages/components/PageSchemasJsonLd";

/** The page in each language it is published in (where it isn't, its German page answers instead: a temporary redirect). */
const REF = { kind: "page", slug: "terms", route: "terms" } as const;

export const generateMetadata = async () => withLanguageVersions(await legalMetadata("terms"), REF);

const Terms = async () => {
  await requireInLanguage(REF);
  return (
    <>
      <LegalPage doc={await getLegalDoc("terms")} />
      <PageSchemasJsonLd pages={[{ kind: "page", slug: "terms" }]} />
    </>
  );
};

export default Terms;
