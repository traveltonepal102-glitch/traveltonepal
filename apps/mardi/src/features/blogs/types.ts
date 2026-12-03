import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { SiteImageSource } from "@ttn/site-data/images";

import type { HomeGuide } from "@/features/home/types";
import type { SitePageTop } from "@/features/site-pages/types";

/** A blog in the list: its card, with who wrote it, when and how long it takes to read. */
export type BlogListPost = HomeGuide & { author: string; readMinutes: number; publishedOn: string; dateLabel: string };

/**
 * The Blogs page in the page's language: its top and Google result from Pages › Travel guides, every blog of this website, newest first, and
 * the one shown large above the list ("Start here"), or null for none.
 */
export type BlogsPageData = { language: SiteLanguage; top: SitePageTop; guides: BlogListPost[]; featuredSlug?: string | null };

/** The "Start here" card's people, read from that blog's own page: the author's photo and who checked it. */
export type FeaturedBlogPeople = { authorPhoto?: SiteImageSource; checkerName?: string };
