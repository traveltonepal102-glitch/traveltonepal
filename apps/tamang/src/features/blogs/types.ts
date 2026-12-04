import type { SiteLanguage } from "@ttn/config/siteLanguage";

import type { HomeGuide, HomeTrekCard } from "@/features/home/types";
import type { SitePageTop } from "@/features/site-pages/types";

/** A travel guide in the list: its card, plus who wrote it, how long it takes to read and its place in "Start with these". */
export type BlogListItem = HomeGuide & { authorName: string; readMinutes: number; startHerePosition: number | null };

/**
 * The travel guides page: its top and Google result from Pages › Travel guides, every guide of this website (newest
 * first), the ones a new visitor starts with, and the main trek for the closing call to action, in the page's language.
 */
export type BlogsPageData = { language: SiteLanguage; top: SitePageTop; guides: BlogListItem[]; startHere: BlogListItem[]; trek: HomeTrekCard | null };
