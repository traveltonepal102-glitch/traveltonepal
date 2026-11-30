import { CookieSettingsPanel } from "@/features/consent/components/CookieSettingsPanel";
import { LegalPage } from "@/features/legal/components/LegalPage";
import { legalMetadata } from "@/features/legal/seo";
import { getLegalDoc } from "@/features/legal/services/legalRepository";
import { requireInLanguage, withLanguageVersions } from "@/features/page-versions/languageVersions";
import { PageSchemasJsonLd } from "@/features/site-pages/components/PageSchemasJsonLd";

/** The page in each language it is published in (where it isn't, its German page answers instead: a temporary redirect). */
const REF = { kind: "page", slug: "cookies", route: "cookies" } as const;

export const generateMetadata = async () => withLanguageVersions(await legalMetadata("cookies"), REF);

const CookieSettings = async () => {
  await requireInLanguage(REF);
  return (
    <>
      <LegalPage doc={await getLegalDoc("cookies")}>
        <CookieSettingsPanel />
      </LegalPage>
      <PageSchemasJsonLd pages={[{ kind: "page", slug: "cookies" }]} />
    </>
  );
};

export default CookieSettings;
