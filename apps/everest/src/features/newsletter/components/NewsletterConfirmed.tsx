import Link from "next/link";

import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localRoutes } from "@/lib/i18n/currentLanguage";
import { localWords } from "@/lib/i18n/localWords";

import { NEWSLETTER_WORDS } from "../newsletterWords";

/** Shown after a new subscriber clicks the confirm button in Brevo's email, in the language they signed up in. */
export const NewsletterConfirmed = async () => {
  const [routes, { confirmed: words }] = await Promise.all([localRoutes(), localWords(NEWSLETTER_WORDS)]);
  return (
    <main id="main" className="wrap flex flex-col gap-4 py-16 md:py-24">
      <span aria-hidden="true" className="inline-flex size-14 items-center justify-center rounded-2xl bg-glacier-tint text-ocean">
        <TrailIcon name="check" size={28} />
      </span>
      <h1>{words.title}</h1>
      <p className="text-lg leading-7.5">{words.text}</p>
      <div className="actions pt-1.5">
        <Link href={routes.home} className={primaryButton}>
          {words.seeTrek}
        </Link>
        <Link href={routes.blogs} className={outlineButton}>
          {words.readBlog}
        </Link>
      </div>
    </main>
  );
};
