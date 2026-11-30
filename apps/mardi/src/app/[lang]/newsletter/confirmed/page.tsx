import type { Metadata } from "next";

import { NewsletterConfirmed } from "@/features/newsletter/components/NewsletterConfirmed";
import { NEWSLETTER_WORDS } from "@/features/newsletter/newsletterWords";
import { localWords } from "@/lib/i18n/localWords";

/** Where Brevo sends a new subscriber after they confirm: not a page for Google. Its title in the page's language. */
export const generateMetadata = async (): Promise<Metadata> => ({ title: (await localWords(NEWSLETTER_WORDS)).confirmed.documentTitle, robots: { index: false, follow: true } });

const NewsletterConfirmedPage = () => <NewsletterConfirmed />;

export default NewsletterConfirmedPage;
