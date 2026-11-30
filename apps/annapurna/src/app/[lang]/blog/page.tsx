import { BlogsPage } from "@/features/blogs/components/BlogsPage";
import { getBlogsPage } from "@/features/blogs/services/blogsRepository";
import { requireInLanguage, withLanguageVersions } from "@/features/page-versions/languageVersions";
import { PageSchemasJsonLd } from "@/features/site-pages/components/PageSchemasJsonLd";
import { sitePageMetadata } from "@/features/site-pages/seo";
import { localRoutes } from "@/lib/i18n/currentLanguage";

/** The blog list in each language its page in Pages is published in (where it isn't, its German page answers instead: a temporary redirect). */
const REF = { kind: "blogs", page: 1 } as const;

export const generateMetadata = async () => withLanguageVersions(await sitePageMetadata((await getBlogsPage()).top, (await localRoutes()).blogs), REF);

const Blogs = async () => {
  await requireInLanguage(REF);
  return (
    <>
      <BlogsPage listPage={1} />
      <PageSchemasJsonLd pages={[{ kind: "page", slug: "travel-guides" }]} />
    </>
  );
};

export default Blogs;
