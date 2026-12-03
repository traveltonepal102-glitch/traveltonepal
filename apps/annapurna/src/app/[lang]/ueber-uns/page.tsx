import { AboutPage } from "@/features/about/components/AboutPage";
import { getAboutContent } from "@/features/about/services/aboutRepository";
import { requireInLanguage, withLanguageVersions } from "@/features/page-versions/languageVersions";
import { PageSchemasJsonLd } from "@/features/site-pages/components/PageSchemasJsonLd";
import { sitePageMetadata } from "@/features/site-pages/seo";
import { localRoutes } from "@/lib/i18n/currentLanguage";

/** The page in each language it is published in (where it isn't, its German page answers instead: a temporary redirect). */
const REF = { kind: "page", slug: "about", route: "about" } as const;

export const generateMetadata = async () => withLanguageVersions(await sitePageMetadata((await getAboutContent()).top, (await localRoutes()).about), REF);

const About = async () => {
  await requireInLanguage(REF);
  return (
    <>
      <AboutPage />
      <PageSchemasJsonLd pages={[{ kind: "page", slug: "about" }]} />
    </>
  );
};

export default About;
