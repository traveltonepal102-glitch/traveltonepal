"use client";

import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { MouseEvent, ReactNode } from "react";

import { sitePath } from "@/lib/routes";

type LanguageLinkProps = { language: SiteLanguage; className: string; children: ReactNode };

/**
 * A language in the language menu: "/language?to=de", plus the page's own path ("&from=/about") added when it is clicked,
 * so the switch finds the page even where the browser sends no Referer. Added on click, not rendered: the page is built
 * ahead under its route path ("/en/about"), not the address the browser shows. Without script the Referer is used.
 */
export const LanguageLink = ({ language, className, children }: LanguageLinkProps) => {
  const href = sitePath(`/language?to=${language}`);
  // The browser then follows the link as usual (a new tab too), with the page added to its address.
  const addPage = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.href = `${href}&from=${encodeURIComponent(window.location.pathname)}`;
  };
  return (
    <a href={href} hrefLang={language} lang={language} rel="nofollow" onClick={addPage} onAuxClick={addPage} className={className}>
      {children}
    </a>
  );
};
