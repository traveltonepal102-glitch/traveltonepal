import type { SiteLanguage } from "@ttn/config/siteLanguage";

import type { HomeGuide } from "@/features/home/types";
import type { SitePageTop } from "@/features/site-pages/types";

/** The Blogs page in the page's language: its top and Google result from Pages › Travel guides, and every blog of this website, newest first. */
export type BlogsPageData = { language: SiteLanguage; top: SitePageTop; guides: HomeGuide[] };
