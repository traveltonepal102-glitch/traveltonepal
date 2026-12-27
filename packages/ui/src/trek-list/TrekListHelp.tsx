import type { ReactNode } from "react";

import { TREK_LIST_WORDS } from "../lib/trekListWords";
import type { TrekListLanguage } from "../lib/trekListWords";
import { trekListIcon } from "./trekListIcons";
import { FOCUS } from "./trekListStyles";

type TrekListHelpProps = {
  language: TrekListLanguage;
  /** Each only when the website has it in Site settings. */
  whatsApp?: { href: string; logo: ReactNode };
  emailHref?: string;
};

const LINK = `inline-flex min-h-6 items-center gap-1.5 text-sm font-bold no-underline hover:underline ${FOCUS}`;

/** "Not sure which trek?" under the filters: ask on WhatsApp or by email. Nothing while the website has neither. */
export const TrekListHelp = ({ language, whatsApp, emailHref }: TrekListHelpProps) => {
  const words = TREK_LIST_WORDS[language].help;
  if (!whatsApp && !emailHref) return null;
  return (
    <div className="flex items-start gap-3 rounded-(--tl-radius) border border-solid border-(--tl-line) bg-(--tl-tint) p-4 text-(--tl-ink)">
      <span className="inline-flex size-9 flex-none items-center justify-center rounded-(--tl-control) bg-(--tl-accent) text-white">{trekListIcon("support_agent", 20)}</span>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="m-0 leading-6 font-bold">{words.title}</p>
        <p className="m-0 text-sm leading-5 text-(--tl-text)">{words.text}</p>
        <p className="m-0 mt-1 flex flex-wrap gap-x-4 gap-y-1">
          {whatsApp && (
            <a href={whatsApp.href} target="_blank" rel="nofollow noopener" className={`${LINK} text-(--tl-wa) hover:text-(--tl-wa)`}>
              {whatsApp.logo}
              {words.whatsApp}
            </a>
          )}
          {emailHref && (
            <a href={emailHref} rel="nofollow" className={`${LINK} text-(--tl-accent) hover:text-(--tl-accent)`}>
              {trekListIcon("mail", 16)}
              {words.email}
            </a>
          )}
        </p>
      </div>
    </div>
  );
};
