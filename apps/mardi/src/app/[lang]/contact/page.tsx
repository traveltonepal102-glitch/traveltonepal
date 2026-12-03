import { ContactPage } from "@/features/contact/components/ContactPage";
import { getContactPage } from "@/features/contact/services/contactRepository";
import { requireInLanguage, withLanguageVersions } from "@/features/page-versions/languageVersions";
import { PageSchemasJsonLd } from "@/features/site-pages/components/PageSchemasJsonLd";
import { sitePageMetadata } from "@/features/site-pages/seo";
import { localRoutes } from "@/lib/i18n/currentLanguage";

/** The page in each language it is published in (elsewhere: its main language's page). */
const REF = { kind: "page", slug: "contact", route: "contact" } as const;

export const generateMetadata = async () => withLanguageVersions(await sitePageMetadata((await getContactPage()).top, (await localRoutes()).contact), REF);

const Contact = async () => {
  await requireInLanguage(REF);
  return (
    <>
      <ContactPage />
      <PageSchemasJsonLd pages={[{ kind: "page", slug: "contact" }]} />
    </>
  );
};

export default Contact;
