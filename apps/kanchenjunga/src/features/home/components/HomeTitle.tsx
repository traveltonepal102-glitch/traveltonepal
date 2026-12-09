import { getWhatsAppUrl } from "@ttn/config/contact";

import { outlineOnDarkButton, primaryButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { formatUsd } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { localWords } from "@/lib/i18n/localWords";

import { BOOK_ANCHOR } from "../bookAnchor";
import { toHomeRating } from "../homeRows";
import { getReviewSettings } from "../services/reviewSettingsRepository";
import type { HomeTop, HomeTrek } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";

type HomeTitleProps = { top: HomeTop; trek: HomeTrek | null; hasReviews: boolean };

/**
 * The hero's words (design: Home, hero): where the trek is, the label and H1 from Pages › Home (or the trek's Google card),
 * the intro, the photo badges, then "Check dates & prices" (to the booking card), "Ask on WhatsApp", the lowest price per
 * person, and what Google says of the company when its own review page and rating are typed in admin › Reviews.
 */
export const HomeTitle = async ({ top, trek, hasReviews }: HomeTitleProps) => {
  const [language, allWords, reviewSettings] = await Promise.all([currentLanguage(), localWords(TREK_PAGE_WORDS), getReviewSettings()]);
  const rating = toHomeRating(reviewSettings);
  const words = allWords.top;
  const lowest = trek?.pricing.prices.length ? Math.min(...trek.pricing.prices.map((price) => price.priceUsd)) : null;
  return (
    <div className="flex max-w-215 flex-col [--text-measure:none]">
      {trek?.place && <p className="mb-4.5 text-sm text-white/82">{trek.place}</p>}
      {top.eyebrow && <p className="eyebrow eyebrow-peak text-white">{top.eyebrow}</p>}
      <h1 className="mt-4 max-w-220 text-white md:text-[clamp(44px,3.6vw,60px)] md:leading-[1.04]">{top.heading}</h1>
      {top.intro && <p className="mt-4.5 max-w-150 text-base leading-7 text-white/92 md:text-lg md:leading-7.5">{top.intro}</p>}
      {trek && trek.badges.length > 0 && (
        <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0">
          {trek.badges.map((badge) => (
            <li key={badge.label} className="flex items-center gap-1.5 rounded-full border border-solid border-white/35 bg-white/14 px-3 py-1.5 text-[13px] leading-4.5 font-semibold">
              <TrailIcon name={badge.icon} size={17} />
              {badge.label}
            </li>
          ))}
        </ul>
      )}
      {trek && (
        <div className="actions mt-6.5 gap-3">
          {top.buttonLabel && (
            <a href={`#${BOOK_ANCHOR}`} className={primaryButton}>
              {top.buttonLabel}
            </a>
          )}
          {top.secondLabel && (
            <a href={getWhatsAppUrl(words.askMessage(trek.name))} target="_blank" rel="nofollow noopener" className={outlineOnDarkButton}>
              <WhatsAppLogo />
              {top.secondLabel}
            </a>
          )}
          {lowest !== null && (
            <p className="text-[15px] text-white/88 sm:ml-2">
              {words.fromPrice} <strong className="text-[22px] text-white">{formatUsd(lowest, language, trek.currency)}</strong> {words.perPerson}
            </p>
          )}
        </div>
      )}
      {rating && (
        // What Google says, typed in the admin; a link to the reviews when the page shows them.
        <a href={hasReviews ? "#reviews" : undefined} className="mt-5 inline-flex min-h-11 items-center gap-2.5 self-start text-[15px] text-white/88 no-underline hover:text-white">
          <span aria-hidden="true" className="font-[Arial,sans-serif] text-lg font-bold text-white">
            G
          </span>
          <span role="img" aria-label={words.stars(words.rating(rating.rating))} className="flex">
            {Array.from({ length: 5 }, (_, star) => (
              <TrailIcon key={star} name="star" size={15} className="fill-white" />
            ))}
          </span>
          <span>
            <strong className="font-semibold text-white">{words.rating(rating.rating)}</strong> · {words.googleReviews(rating.count)}
          </span>
        </a>
      )}
    </div>
  );
};
