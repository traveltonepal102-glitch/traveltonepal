import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { GuideHelpBox } from "@ttn/config/guideHelpBox";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { outlineButton, outlineOnDarkButton, whatsAppButton, whatsAppPill } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { trekFacts } from "@/features/home/trekFacts";
import type { HomeTrekCard } from "@/features/home/types";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";
import type { BlogTocLink } from "../types";

/** "Plan this trek" (design: Article's aside): the blog's trek with its photo, facts and the way to it. Without a page or a phone number, only its name and facts. */
export const PlanThisTrek = async ({ trek }: { trek: HomeTrekCard }) => {
  const [{ phoneDisplay }, language] = await Promise.all([getSiteSettings(), currentLanguage()]);
  const words = BLOG_ARTICLE_WORDS[language];

  return (
    <section aria-labelledby="plan-trek-h" className="overflow-hidden rounded-lg border border-solid border-line bg-white">
      {trek.image && (
        <div className="relative aspect-16/10 bg-rhodo-tint">
          <SiteImage image={trek.image} sizes="300px" className="object-cover" />
        </div>
      )}
      <div className="flex flex-col gap-1.5 p-5">
        <p className="text-xs leading-4 font-semibold tracking-[0.16em] text-rhodo uppercase">{words.planThisTrek}</p>
        <h2 id="plan-trek-h" lang={trek.language === language ? undefined : trek.language} className="text-xl! leading-6.5!">
          {trek.name}
        </h2>
        <p className="text-[15px] leading-5.5 text-muted">{trekFacts(trek, language)}</p>
        {trek.hasPage && <OtherLanguageLabel itemLanguage={trek.language} pageLanguage={language} className="self-start" />}
        {trek.hasPage ? (
          <Link href={trek.href} className={`${outlineButton} mt-2 w-full`}>
            {words.viewTrek}
          </Link>
        ) : (
          phoneDisplay && (
            <a href={getWhatsAppUrl(words.askMessage(trek.name))} target="_blank" rel="nofollow noopener" className={`${whatsAppButton} mt-2 w-full`}>
              <WhatsAppLogo />
              {words.askAboutIt}
            </a>
          )
        )}
      </div>
    </section>
  );
};

/** The help box, worded per blog in the admin, on charcoal (design: "Not sure when to go?"); both messages start with the same words. A way left blank in Site settings is left out, and with neither so is the box. */
export const BlogHelpBox = async ({ box, blogTitle }: { box: GuideHelpBox; blogTitle: string }) => {
  const [{ phoneDisplay, email }, language] = await Promise.all([getSiteSettings(), currentLanguage()]);
  if (!phoneDisplay && !email) return null;
  const words = BLOG_ARTICLE_WORDS[language];

  return (
    <section aria-labelledby="blog-help-h" className="flex flex-col gap-2 rounded-lg bg-charcoal p-6 text-white">
      <h2 id="blog-help-h" className="text-[21px]! leading-7! text-white!">
        {box.heading}
      </h2>
      <p className="mb-2 text-[15px] leading-[1.6] text-white/85">{box.text}</p>
      {phoneDisplay && (
        <a href={getWhatsAppUrl(box.message)} target="_blank" rel="nofollow noopener" className={`${whatsAppPill} focus-visible:outline-white`}>
          <WhatsAppLogo />
          WhatsApp
        </a>
      )}
      {email && (
        <a href={getEmailUrl({ subject: words.emailSubject(blogTitle), body: box.message })} rel="nofollow" className={`${outlineOnDarkButton} min-h-11.5! rounded-full! focus-visible:outline-white`}>
          <TrailIcon name="mail" />
          {words.email}
        </a>
      )}
    </section>
  );
};

/** "On this page" folded at the top of the blog, where there is no room beside it. */
export const BlogTocFolded = ({ links, label }: { links: readonly BlogTocLink[]; label: string }) => (
  <details className="group rounded-lg border border-solid border-line bg-white xl:hidden">
    <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-3 px-5 text-[13px] font-semibold tracking-[0.2em] text-muted uppercase [&::-webkit-details-marker]:hidden">
      {label}
      <TrailIcon name="chevron" size={18} className="group-open:rotate-180" />
    </summary>
    <ul className="flex flex-col px-5 pb-3">
      {links.map((link) => (
        <li key={link.id}>
          <a href={`#${link.id}`} className="flex min-h-10 items-center text-[15px] leading-5.5 font-semibold text-text no-underline hover:text-rhodo">
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  </details>
);
