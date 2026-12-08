import type { SiteLanguage } from "@ttn/config/siteLanguage";

import type { HomeGuide } from "@/features/home/types";
import type { SitePageTop } from "@/features/site-pages/types";

/** A blog on the list: its card, plus who wrote it and how long it takes to read (design: Plan your trip's cards). */
export type BlogListItem = HomeGuide & { author: string; readMinutes: number; publishedOn: string; publishedLabel: string };

/** The Blogs page in the page's language: its top and Google result from Pages › Travel guides, and every blog of this website, newest first. */
export type BlogsPageData = { language: SiteLanguage; top: SitePageTop; guides: BlogListItem[] };
