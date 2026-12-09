import type { ReactNode } from "react";

import { ExternalIcon } from "./ExternalIcon";
import { GoogleLogo } from "./GoogleLogo";
import { GoogleStars } from "./GoogleStars";
import type { GoogleReviewWords } from "../lib/googleReviewWords";

/**
 * Put on anything inside the card a visitor clicks for itself ("More", the photos): it lifts it above the card's link.
 * The text's fade is a layer of its own, so the link is lifted too (`z-1`).
 */
export const ABOVE_REVIEW_LINK = "relative z-2";

/** The classes for the "More" / "Less" button of the text, in Google's blue (with ABOVE_REVIEW_LINK). */
export const GOOGLE_MORE_BUTTON = `${ABOVE_REVIEW_LINK} min-h-8! text-sm! text-google-blue hover:text-google-blue-deep`;

const SITE_NAMES = { google: "Google", tripadvisor: "Tripadvisor" } as const;

type GoogleReviewCardProps = {
  name: string;
  /** The review itself on the review site. */
  url: string;
  rating: number;
  /** e.g. "5 months ago". */
  when: string;
  source: "google" | "tripadvisor";
  /** GoogleReviewAvatar with the website's image. */
  avatar: ReactNode;
  /** The words, folded by the website's own "Read more" component with GOOGLE_MORE_BUTTON on its button, in a <blockquote cite>. */
  children: ReactNode;
  /** The photos the reviewer posted (each opening the website's photo viewer), inside ABOVE_REVIEW_LINK. */
  photos?: ReactNode;
  /** A review of another business than the website's own: that business's name, said under the stars. */
  business?: string | null;
  words: GoogleReviewWords;
  /** "li" in a list (default), "div" in a carousel slide. */
  as?: "li" | "div";
  className?: string;
};

/**
 * One review laid out the way Google shows it (decided 2026-12-08): the reviewer's photo (else their initial), name,
 * stars and when, the review site's mark; the words as they were written; the photos they posted. The whole card opens
 * the review itself on the review site in a new tab: the name's link covers the card (`z-1`), and only what is marked
 * ABOVE_REVIEW_LINK sits above it.
 */
export const GoogleReviewCard = ({ name, url, rating, when, source, avatar, children, photos, business, words, as: Tag = "li", className = "" }: GoogleReviewCardProps) => {
  const site = SITE_NAMES[source];
  return (
    <Tag
      className={`group/review relative flex flex-col gap-2.5 rounded-[10px] border border-solid border-google-line bg-google-surface p-4 text-left text-google-ink transition-shadow hover:shadow-google motion-reduce:transition-none ${className}`}
    >
      <div className="flex items-start gap-3">
        {avatar}
        <div className="min-w-0 flex-1">
          <p className="m-0 truncate text-[15px] leading-[1.3] font-semibold">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={words.readOnLabel(name, site)}
              className="text-inherit no-underline group-hover/review:underline after:absolute after:inset-0 after:z-1 after:rounded-[10px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-google-blue"
            >
              {name}
            </a>
          </p>
          <p className="m-0 mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] text-google-grey">
            <GoogleStars rating={rating} label={words.stars(rating)} />
            <span className="whitespace-nowrap">{when}</span>
          </p>
          {business && <p className="m-0 mt-1 text-xs leading-snug text-google-grey">{words.reviewOf(business)}</p>}
        </div>
        {source === "google" ? <GoogleLogo size={22} className="flex-none" /> : <span className="flex-none text-xs font-semibold text-google-grey">{site}</span>}
      </div>
      {children}
      {photos}
      {/* The card is the link (the name's, above); this says where it goes. */}
      <p aria-hidden="true" className="m-0 mt-auto inline-flex items-center gap-1.5 pt-1 text-[13px] font-semibold text-google-blue group-hover/review:underline">
        {words.readOn(site)}
        <ExternalIcon size={14} />
      </p>
    </Tag>
  );
};
