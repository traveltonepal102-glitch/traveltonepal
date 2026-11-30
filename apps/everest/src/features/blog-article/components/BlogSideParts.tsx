import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { GuideHelpBox } from "@ttn/config/guideHelpBox";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { outlineOnDarkButton, primaryButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { trekFacts } from "@/features/home/trekFacts";
import type { HomeTrekCard } from "@/features/home/types";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";
import type { BlogTocLink } from "../types";

/** "Plan this trek": the blog's trek in one small card, and the way to it. Without a page or a phone number, only its name and facts. */
export const PlanThisTrek = async ({ trek, language }: { trek: HomeTrekCard; language: SiteLanguage }) => {
  const { phoneDisplay } = await getSiteSettings(language);
  const words = BLOG_ARTICLE_WORDS[language];

  return (
  <section aria-labelledby="plan-trek-h" className="flex flex-col gap-3 rounded-2xl border border-solid border-line bg-snow p-4.5">
    <div className="flex items-center gap-3">
      <span className="relative block size-16 flex-none overflow-hidden rounded-[10px] bg-ocean-tint">{trek.image && <SiteImage image={{ ...trek.image, alt: "" }} sizes="64px" className="object-cover" />}</span>
      <span className="flex min-w-0 flex-col">
        <span className="text-sm leading-5 text-muted">{words.planThisTrek}</span>
        <h2 id="plan-trek-h" lang={trek.language === language ? undefined : trek.language} className="text-lg! leading-5.75!">
          {trek.name}
        </h2>
        <OtherLanguageLabel itemLanguage={trek.language} pageLanguage={language} className="self-start" />
      </span>
    </div>
    <p className="text-sm leading-5 text-muted">{trekFacts(trek, language)}</p>
    {trek.hasPage ? (
      <Link href={trek.href} className={`${primaryButton} min-h-11!`}>
        {words.viewTrek}
      </Link>
    ) : (
      phoneDisplay && (
        <a href={getWhatsAppUrl(words.askMessage(trek.name))} target="_blank" rel="nofollow noopener" className={`${whatsAppButton} min-h-11!`}>
          <WhatsAppLogo />
          {words.askAboutIt}
        </a>
      )
    )}
  </section>
  );
};

/**
 * The help box, worded per blog in the admin; both messages start with the same words, and the buttons and the email's
 * subject are in the page's `language`. A way left blank in Site settings is left out, and with neither so is the box.
 */
export const BlogHelpBox = async ({ box, blogTitle, language }: { box: GuideHelpBox; blogTitle: string; language: SiteLanguage }) => {
  const { phoneDisplay, email } = await getSiteSettings(language);
  const words = BLOG_ARTICLE_WORDS[language];
  if (!phoneDisplay && !email) return null;

  return (
  <section aria-labelledby="blog-help-h" className="flex flex-col gap-2 rounded-2xl bg-ocean-deep p-4.5 text-snow">
    <h2 id="blog-help-h" className="text-lg! leading-5.75! text-snow!">
      {box.heading}
    </h2>
    <p className="text-[15px] leading-5.5 text-on-ocean-muted">{box.text}</p>
    <div className={`mt-1 grid gap-2 ${phoneDisplay && email ? "grid-cols-2" : ""}`}>
      {phoneDisplay && (
        <a href={getWhatsAppUrl(box.message)} target="_blank" rel="nofollow noopener" className={`${whatsAppButton} min-h-11! px-3!`}>
          <WhatsAppLogo />
          WhatsApp
        </a>
      )}
      {email && (
        <a href={getEmailUrl({ subject: words.emailSubject(blogTitle), body: box.message })} rel="nofollow" className={`${outlineOnDarkButton} min-h-11! px-3!`}>
          <TrailIcon name="mail" />
          {words.email}
        </a>
      )}
    </div>
  </section>
  );
};

/** "On this page" (`title`) folded at the top of the blog, where there is no room beside it. */
export const BlogTocFolded = ({ links, title }: { links: readonly BlogTocLink[]; title: string }) => (
  <details className="group rounded-[14px] border border-solid border-line bg-snow lg:hidden">
    <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-3 px-4.5 font-semibold text-ink">
      {title}
      <TrailIcon name="chevron" size={18} className="group-open:rotate-180" />
    </summary>
    <ul className="flex flex-col px-4.5 pb-3">
      {links.map((link) => (
        <li key={link.id}>
          <a href={`#${link.id}`} className="flex min-h-10 items-center text-[15px] leading-5.5 text-text no-underline hover:text-ocean">
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  </details>
);
