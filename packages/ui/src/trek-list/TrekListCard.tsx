import type { ReactNode } from "react";

import type { IconName } from "../icon";
import { TREK_LIST_WORDS } from "../lib/trekListWords";
import type { TrekListLanguage } from "../lib/trekListWords";
import { trekListIcon } from "./trekListIcons";
import { ACCENT_BUTTON, FOCUS } from "./trekListStyles";

type TrekListCardProps = {
  language: TrekListLanguage;
  /** The trek's name as a link with TREK_CARD_LINK, which covers the card. */
  title: ReactNode;
  name: string;
  /** The photo, filling its box. */
  photo?: ReactNode;
  region: string;
  /** The label from the trek editor, on the photo ("Bucket-list trek"). */
  badge?: string;
  level: string;
  summary: string;
  /** Written in the page's language; a blank one is left out. */
  days: string;
  highestPoint: string;
  bestMonths: string;
  price: string;
  /** Opens WhatsApp about this trek; none while the website has no number. */
  ask?: { href: string; logo: ReactNode };
};

const Fact = ({ icon, label, value }: { icon: IconName; label: string; value: string }) => (
  <li className="flex min-w-0 flex-col items-start gap-0.5">
    <span className="inline-flex text-(--tl-accent)">{trekListIcon(icon, 16)}</span>
    <span className="font-bold">
      <span className="sr-only">{label}: </span>
      {value}
    </span>
  </li>
);

/** A trek on the Treks page (as Travel To Nepal's): photo, difficulty, name, summary, facts, price, "View trek" and "Ask". */
export const TrekListCard = ({ language, title, name, photo, region, badge, level, summary, days, highestPoint, bestMonths, price, ask }: TrekListCardProps) => {
  const words = TREK_LIST_WORDS[language].card;
  const pill = "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs leading-4 font-bold";
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-(--tl-radius) border border-solid border-(--tl-line) bg-white text-(--tl-text) shadow-[0_1px_3px_rgba(0,0,0,.06)] transition-shadow focus-within:shadow-[0_10px_28px_rgba(0,0,0,.14)] hover:shadow-[0_10px_28px_rgba(0,0,0,.14)] has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-2 has-[h3_a:focus-visible]:outline-(--tl-ink)">
      <div className="relative aspect-16/10 bg-(--tl-tint)">
        {photo}
        <div className="absolute inset-x-3 top-3 flex flex-wrap gap-1.5">
          {region && (
            <span className={`${pill} bg-white/95 text-(--tl-ink)`}>
              {trekListIcon("location_on", 14)}
              {region}
            </span>
          )}
          {badge && <span className={`${pill} bg-(--tl-accent) text-white`}>{badge}</span>}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-4">
        {level && <span className={`${pill} self-start bg-(--tl-tint) text-(--tl-accent)`}>{level}</span>}
        <h3 className="m-0 text-xl! leading-snug!">{title}</h3>
        {summary && <p className="m-0 line-clamp-3 text-sm leading-5.5">{summary}</p>}
        <ul className="m-0 mt-auto grid list-none grid-cols-3 gap-1.5 border-0 border-y border-solid border-(--tl-line) p-0 py-2.5 text-[13px] leading-4.5">
          {days && <Fact icon="calendar_month" label={words.days} value={days} />}
          {highestPoint && <Fact icon="altitude" label={words.highestPoint} value={highestPoint} />}
          {bestMonths && <Fact icon="wb_sunny" label={words.bestMonths} value={bestMonths} />}
        </ul>
        {price ? (
          <p className="m-0 flex flex-wrap items-baseline gap-x-1.5 text-sm text-(--tl-muted)">
            {words.from} <strong className="text-[26px] leading-8 font-extrabold text-(--tl-accent)">{price}</strong> {words.perPerson}
          </p>
        ) : (
          <p className="m-0 text-lg font-bold text-(--tl-accent)">{words.onRequest}</p>
        )}
        <div className="flex gap-2">
          {/* The name's link covers the card; this only looks like its button. */}
          <span aria-hidden="true" className={`${ACCENT_BUTTON} min-h-11 flex-1 px-3 text-[15px] group-hover:bg-(--tl-accent-deep)`}>
            {words.view}
            {trekListIcon("arrow_forward", 16)}
          </span>
          {ask && (
            <a
              href={ask.href}
              target="_blank"
              rel="nofollow noopener"
              aria-label={words.askAbout(name)}
              className={`relative z-10 inline-flex min-h-11 flex-none items-center gap-1.5 rounded-(--tl-control) border border-solid border-(--tl-wa)/25 bg-(--tl-wa)/8 px-3.5 text-[15px] font-bold text-(--tl-wa) no-underline hover:bg-(--tl-wa)/16 hover:text-(--tl-wa) ${FOCUS}`}
            >
              {ask.logo}
              {words.ask}
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
