import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { followSiteRedirect } from "@/features/seo/services/siteRedirectsRepository";

/** Cache Components needs at least one address to prerender: this one (a 404). */
const NO_PAGE = "no-page-yet";

// Every address no route of the website matches ("/home-page", "/old/trek"): followed when admin › Redirects lists it,
// else a 404 (the group's not-found page). Addresses under /treks, /regions and /travel-guides are checked by their pages.
export const generateStaticParams = () => [{ path: [NO_PAGE] }];

// A direct visit waits for the answer instead of streaming a skeleton, so it is a real 308/307 or 404 (as treks/[slug]).
export const ensureStatic = "navigation";
export const instant = false;

// It only ever redirects or answers 404, so its title is the 404 page's.
export const metadata: Metadata = { title: "Page not found" };

const OldAddressPage = async ({ params }: PageProps<"/[...path]">) => {
  const { path } = await params;
  await followSiteRedirect(`/${path.join("/")}`);
  notFound();
};

export default OldAddressPage;
