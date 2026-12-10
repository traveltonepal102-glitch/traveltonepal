import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { NOT_FOUND_WORDS } from "@/features/not-found/notFoundWords";
import { followSiteRedirect } from "@/features/site-redirects/services/siteRedirectsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { languagePrefix } from "@/lib/routes";

/** Cache Components needs at least one address to prerender: this one (a 404). */
const NO_PAGE = "no-page-yet";

// No page of the website is this deep: an address here is an old one (e.g. "/trips/old-trek" from the website before
// this one), followed when admin › Redirects lists it, else a 404 (the language's not-found page).
export const generateStaticParams = () => [{ slug: NO_PAGE, rest: [NO_PAGE] }];

// A direct visit waits for the answer instead of streaming the skeleton, so it is a real 308/307 or 404 (as [slug]).
export const ensureStatic = "navigation";
export const instant = false;

// It only ever redirects or answers 404, so its title is the 404 page's.
export const generateMetadata = async (): Promise<Metadata> => ({ title: NOT_FOUND_WORDS[await currentLanguage()].title, robots: { index: false, follow: true } });

const OldAddressPage = async ({ params }: PageProps<"/[lang]/[slug]/[...rest]">) => {
  const { slug, rest } = await params;
  await followSiteRedirect(`${languagePrefix(await currentLanguage())}/${[slug, ...rest].join("/")}`);
  notFound();
};

export default OldAddressPage;
