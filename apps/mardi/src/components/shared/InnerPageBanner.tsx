import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { ReactNode } from "react";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { languageOfPath } from "@/lib/languages";

import { SHARED_COMPONENT_WORDS } from "./sharedWords";

type InnerPageBannerProps = {
  /** The home page in the page's language ("/", "/de"), the breadcrumb's first link; the page's language is read from it. */
  homeHref: string;
  /** Where the page sits after "Home"; the last one is the page itself. */
  crumbs: readonly { label: string; href?: string }[];
  /** The small label above the title; "" or none leaves it out. */
  label?: string;
  /** "online": in forest after a green dot (Contact's "Our team is online"; the design's lighter green is under 4.5:1 for small text). */
  labelTone?: "sun" | "online";
  title: string;
  intro?: string;
  /** The title's and intro's language when it isn't the page's (a legal text not translated yet). */
  textLang?: SiteLanguage;
  /** The legal pages' title is a little smaller (design: 38px). */
  isLegal?: boolean;
  /** Under the intro: the About page's numbers, a legal page's date and tabs. */
  children?: ReactNode;
  /** A photo beside the words (About); without it the words take the width. */
  media?: ReactNode;
};

/**
 * The top of the Blog, About, Contact and legal pages (design: `.banner` on the V2 boards): breadcrumb, label, the
 * Fraunces H1 and the intro on the paper band, with the page's own parts under it or a photo beside it. A legal page's
 * tabs sit on its lower edge (no space under them).
 */
export const InnerPageBanner = ({ homeHref, crumbs, label, labelTone = "sun", title, intro, textLang, isLegal = false, children, media }: InnerPageBannerProps) => {
  // A client component (the error page) shows it too, so the language comes from the home link, not the server.
  const language = languageOfPath(homeHref);
  const words = (
    <div className="min-w-0">
      <Breadcrumbs items={[{ label: SHARED_COMPONENT_WORDS[language].home, href: homeHref }, ...crumbs]} language={language} />
      {label && (
        <p className={`eyebrow mt-4.5 ${labelTone === "online" ? "text-forest" : "text-sun-ink"}`}>
          {labelTone === "online" && <span aria-hidden="true" className="size-2 rounded-full bg-yes" />}
          {label}
        </p>
      )}
      <h1 lang={textLang} className={`${label ? "mt-1.5" : "mt-3.5"} ${isLegal ? "min-[641px]:text-[38px]" : ""}`}>
        {title}
      </h1>
      {intro && (
        <p lang={textLang} className={`max-w-[64ch] text-muted ${isLegal ? "mt-2" : "mt-2.5"}`}>
          {intro}
        </p>
      )}
      {children}
    </div>
  );

  return (
    <div className={`banner ${isLegal ? "pb-0" : ""}`}>
      {media ? <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">{words}{media}</div> : <div className="wrap">{words}</div>}
    </div>
  );
};
