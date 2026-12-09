import { GOOGLE_REVIEW_WORDS } from "@ttn/ui/lib/googleReviewWords";

import { WEBSITE_LOCALE } from "@/lib/cacheTags";

/** The shared review words (Google's look, "Review of …") in the website's one language. */
export const REVIEW_WORDS = GOOGLE_REVIEW_WORDS[WEBSITE_LOCALE];
