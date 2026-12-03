import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

import { BlogsPage } from "@/features/blogs/components/BlogsPage";
import { BLOGS_WORDS } from "@/features/blogs/blogsWords";
import { blogsListPageCount, blogsPageTitle } from "@/features/blogs/seo";
import { getBlogsPage } from "@/features/blogs/services/blogsRepository";
import { requireInLanguage, withLanguageVersions } from "@/features/page-versions/languageVersions";
import { sitePageMetadata } from "@/features/site-pages/seo";
import { localRoutes } from "@/lib/i18n/currentLanguage";
import { blogsPagePath } from "@/lib/routes";

type BlogsListPageProps = PageProps<"/[lang]/blogs/page/[page]">;

/** "2" → 2; anything that isn't a whole number above 0 written plainly ("02", "2a") → null. */
const toPageNumber = (page: string) => (/^[1-9]\d*$/.test(page) ? Number(page) : null);

// Every page after the first is built ahead (the first is /blogs). Cache Components needs at least one address, so a
// list of a single page still builds "2" (a 404).
export const generateStaticParams = async () => {
  const pageCount = blogsListPageCount(await getBlogsPage());
  return Array.from({ length: Math.max(1, pageCount - 1) }, (_, index) => ({ page: String(index + 2) }));
};

// A page not built yet (a new blog made the list longer) waits for its finished page, so a page past the end answers a
// real 404 and page 1 a real 308; the development check for "instant" navigation leaves this route alone.
export const ensureStatic = "navigation";
export const instant = false;

export const generateMetadata = async ({ params }: BlogsListPageProps): Promise<Metadata> => {
  const page = toPageNumber((await params).page);
  const data = await getBlogsPage();
  const { top, language } = data;
  if (!page || page > blogsListPageCount(data)) return { title: BLOGS_WORDS[language].notFound };
  // Its own address is its canonical: each page lists different blogs.
  const metadata = await sitePageMetadata({ ...top, seo: { ...top.seo, title: blogsPageTitle(top.seo.title, page, language) } }, blogsPagePath(page, language));
  return withLanguageVersions(metadata, { kind: "blogs", page });
};

const BlogsListPage = async ({ params }: BlogsListPageProps) => {
  const page = toPageNumber((await params).page);
  if (page === 1) permanentRedirect((await localRoutes()).blogs);
  if (page) await requireInLanguage({ kind: "blogs", page });
  if (!page || page > blogsListPageCount(await getBlogsPage())) notFound();
  return <BlogsPage listPage={page} />;
};

export default BlogsListPage;
