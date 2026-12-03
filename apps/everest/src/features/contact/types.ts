import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { ContactContent } from "@ttn/site-data/contactContent";

import type { SitePageTop } from "@/features/site-pages/types";

/** The Contact page as saved in the admin's Pages › Contact (contact details themselves are in Site settings), in the page's `language`. */
export type ContactPageContent = ContactContent & { language: SiteLanguage; top: SitePageTop };
