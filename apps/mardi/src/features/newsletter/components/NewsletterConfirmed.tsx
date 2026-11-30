import Link from "next/link";

import { InnerPageBanner } from "@/components/shared/InnerPageBanner";
import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { localRoutes } from "@/lib/i18n/currentLanguage";
import { localWords } from "@/lib/i18n/localWords";

import { NEWSLETTER_WORDS } from "../newsletterWords";

/** Shown after a new subscriber clicks the confirm button in Brevo's email (design: the inner pages' banner on the paper, InnerPageBanner), in the page's language. */
export const NewsletterConfirmed = async () => {
  const [routes, { confirmed: words }] = await Promise.all([localRoutes(), localWords(NEWSLETTER_WORDS)]);
  return (
    <main id="main" className="pb-14">
      <InnerPageBanner homeHref={routes.home} crumbs={[{ label: words.crumb }]} label={words.label} title={words.title} intro={words.intro}>
        <div className="actions mt-5">
          <Link href={routes.home} className={primaryButton}>
            {words.seeTrek}
          </Link>
          <Link href={routes.blogs} className={outlineButton}>
            {words.readBlog}
          </Link>
        </div>
      </InnerPageBanner>
    </main>
  );
};
