import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

import { BlogArticlePage } from "@/features/blog-article/components/BlogArticlePage";
import { blogMetadata } from "@/features/blog-article/seo";
import { getBlogArticle } from "@/features/blog-article/services/blogArticleRepository";
import { listBlogPages } from "@/features/blogs/services/blogsRepository";
import { getTrekCards } from "@/features/home/services/homeRepository";
import { PageSchemasJsonLd } from "@/features/site-pages/components/PageSchemasJsonLd";
import { followSiteRedirect } from "@/features/site-redirects/services/siteRedirectsRepository";
import { TrekPage } from "@/features/trek-page/components/TrekPage";
import { trekPageMetadata } from "@/features/trek-page/seo";
import { findMovedPath, getTrekPage } from "@/features/trek-page/services/trekPageRepository";
import { listTrekPages } from "@/features/trek-page/services/trekPagesList";
import { withLanguageVersions } from "@/features/page-versions/languageVersions";
import { currentLanguage, localRoutes } from "@/lib/i18n/currentLanguage";
import { languagePrefix, pagePath } from "@/lib/routes";

type SlugPageProps = PageProps<"/[lang]/[slug]">;

const NOT_FOUND_TITLES: Record<SiteLanguage, string> = { en: "Page not found", de: "Seite nicht gefunden" };

/** Cache Components needs at least one address to prerender; until a website has another trek or a blog, this one (a 404). */
const NO_PAGE_YET = "no-page-yet";

// Every trek with a page and every blog is prerendered at build time; one added later renders on its first visit.
export const generateStaticParams = async () => {
  const pages = [...(await listTrekPages()), ...(await listBlogPages())];
  return (pages.length > 0 ? [...new Set(pages.map((page) => page.slug))] : [NO_PAGE_YET]).map((slug) => ({ slug }));
};

// A visit to an address not built yet waits for the finished page instead of streaming (which would fix the status at
// 200), so an unknown address answers a real 404 and the main trek's and a renamed trek's a real 308, also on the first
// visit. No loading.tsx (decided 2026-12-11): React sends a finished page wrapped in one after a skeleton, in a hidden
// block that only JavaScript shows, which crawlers that don't run it can't read.
export const ensureStatic = "navigation";
// Waiting is on purpose (see above), so the development check for "instant" navigation leaves this page alone.
export const instant = false;

export const generateMetadata = async ({ params }: SlugPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const trek = await getTrekPage(slug);
  // Each page names its versions in the other languages by its main slug (hreflang).
  if (trek) return withLanguageVersions(trekPageMetadata(trek), { kind: "trek", mainSlug: trek.card.mainSlug });
  const blog = await getBlogArticle(slug);
  if (blog) return withLanguageVersions(blogMetadata(blog), { kind: "guide", mainSlug: blog.mainSlug });
  return { title: NOT_FOUND_TITLES[await currentLanguage()] };
};

const SlugPage = async ({ params }: SlugPageProps) => {
  const { slug } = await params;
  const trek = await getTrekPage(slug);
  if (trek) {
    return (
      <>
        <TrekPage data={trek} />
        <PageSchemasJsonLd pages={[{ kind: "trek", slug: trek.card.mainSlug }]} />
      </>
    );
  }
  const blog = await getBlogArticle(slug);
  if (blog) {
    return (
      <>
        <BlogArticlePage blog={blog} />
        <PageSchemasJsonLd pages={[{ kind: "guide", slug: blog.mainSlug }]} />
      </>
    );
  }

  // The main trek's page is the home page; a renamed trek's or blog's old address moves on to today's.
  // Addresses are this language's: the main trek's German address moves to the German home page.
  const [{ trekCard, language }, routes] = await Promise.all([getTrekCards(), localRoutes()]);
  const isMainTrek = trekCard?.language === language;
  if (isMainTrek && trekCard?.slug === slug) permanentRedirect(routes.home);
  const moved = await findMovedPath(slug);
  if (moved) permanentRedirect(isMainTrek && trekCard && moved === pagePath(trekCard.slug, language) ? routes.home : moved);
  // A redirect typed in admin › Redirects leads on; anything else is a 404.
  await followSiteRedirect(`${languagePrefix(await currentLanguage())}/${slug}`);
  notFound();
};

export default SlugPage;
