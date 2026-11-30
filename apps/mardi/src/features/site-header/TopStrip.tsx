import { getEmailUrl } from "@ttn/config/contact";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { ReactNode } from "react";

import { SocialLinks } from "@/components/shared/SocialLinks";
import { TrailIcon } from "@/components/ui/TrailIcon";
import type { SiteLink } from "@/features/site-settings/types";

import { NAV_WORDS } from "./navWords";

type TopStripProps = {
  language: SiteLanguage;
  email: string;
  phoneDisplay: string;
  phoneDigits: string;
  /** The Google rating typed in the admin's Reviews, with its profile; null while none is typed. */
  rating: { rating: number; profileUrl: string } | null;
  /** The Google profile from Site settings, linked as "Google reviews" when no rating is typed. */
  googleProfileUrl: string;
  /** The social profiles from Site settings. */
  social: readonly SiteLink[];
  /** The language menu (nothing for a website with one language). */
  languageSwitch: ReactNode;
};

const STRIP_LINK = "inline-flex min-h-6 items-center gap-1.5 text-on-night no-underline hover:text-snow hover:underline hover:underline-offset-3";

/** The right of the strip: the typed Google rating, else a plain link to the Google profile, else nothing. */
const GoogleLink = ({ language, rating, googleProfileUrl }: Pick<TopStripProps, "language" | "rating" | "googleProfileUrl">) => {
  const href = rating?.profileUrl || googleProfileUrl;
  if (!href) return null;
  const words = NAV_WORDS[language];
  // "4.9" / "4,9".
  const score = rating && new Intl.NumberFormat(language, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(rating.rating);
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={STRIP_LINK}>
      <span aria-hidden="true" className="text-sun">
        ★
      </span>
      {score ? words.onGoogle(score) : words.googleReviews}
    </a>
  );
};

/**
 * The dark strip above the header on every page (design: utility bar): the email and phone from Site settings (each only
 * when set), the short line in the middle, and the social profiles, the Google rating and the language menu. Below 1000px
 * only the line stays (the phone menu has the languages).
 */
export const TopStrip = ({ language, email, phoneDisplay, phoneDigits, rating, googleProfileUrl, social, languageSwitch }: TopStripProps) => (
  <div className="dark-band bg-night text-fine text-on-night">
    <div className="wrap grid min-h-9.5 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 py-1.5 max-[1000px]:grid-cols-1">
      <p className="flex flex-wrap gap-x-4.5 max-[1000px]:hidden">
        {email && (
          <a href={getEmailUrl()} rel="nofollow" className={STRIP_LINK}>
            <TrailIcon name="mail" size={14} />
            {email}
          </a>
        )}
        {phoneDisplay && phoneDigits && (
          <a href={`tel:+${phoneDigits}`} className={STRIP_LINK}>
            <TrailIcon name="phone" size={14} />
            {phoneDisplay}
          </a>
        )}
      </p>
      <p className="text-center font-semibold">{NAV_WORDS[language].tagline}</p>
      <div className="flex items-center justify-end gap-4.5 max-[1000px]:hidden">
        <SocialLinks links={social} language={language} className="gap-1" linkClassName="flex size-6 items-center justify-center text-on-night hover:text-snow" iconSize={15} />
        <GoogleLink language={language} rating={rating} googleProfileUrl={googleProfileUrl} />
        {languageSwitch}
      </div>
    </div>
  </div>
);
