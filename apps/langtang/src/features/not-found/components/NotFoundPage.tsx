import { getWhatsAppUrl } from "@ttn/config/contact";
import Image from "next/image";
import Link from "next/link";

import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getHomeData } from "@/features/home/services/homeRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { ROUTES } from "@/lib/routes";

import { popularLinks } from "../popularLinks";
import { NotFoundSearch } from "./NotFoundSearch";

/**
 * A page that doesn't exist (design: 404 page): what happened, a search of the travel guides, the way back to the trek
 * and to WhatsApp (when a number is in Site settings), the home page's photo with the red panda, and the pages most
 * people look for. The route answers a real 404 status.
 */
export const NotFoundPage = async () => {
  const [home, { phoneDisplay }] = await Promise.all([getHomeData(), getSiteSettings()]);
  const links = popularLinks(home);
  const photo = home.top.photo;

  return (
    <main id="main">
      <div className="wrap flex flex-wrap items-center gap-12 pt-[clamp(48px,8vw,110px)] pb-[clamp(56px,8vw,110px)]">
        <div className="flex flex-[1_1_420px] flex-col gap-4.5">
          <span className="eyebrow">Error 404 · Page not found</span>
          <h1 className="text-[clamp(40px,5.6vw,68px)]! leading-[1.02]!">This trail doesn’t go anywhere.</h1>
          <p className="max-w-130 text-[19px] text-muted">
            The page you were looking for has moved or never existed. Even our guides take a wrong turn sometimes. Here is the way back to the valley.
          </p>
          <NotFoundSearch />
          <div className="actions mt-1.5">
            <Link href={ROUTES.home} className={`${primaryButton} min-h-13`}>
              Back to the trek
            </Link>
            {phoneDisplay && (
              <a href={getWhatsAppUrl("Hello! I was looking for a page on your website and could not find it.")} target="_blank" rel="nofollow noopener" className={`${outlineButton} min-h-13`}>
                <WhatsAppLogo />
                Ask us on WhatsApp
              </a>
            )}
          </div>
        </div>
        {photo && (
          <div className="flex flex-[1_1_380px] justify-center">
            <div className="relative w-[min(100%,420px)]">
              <div className="relative aspect-square overflow-hidden rounded-[50%_50%_50%_8px]">
                <SiteImage image={photo} sizes="(min-width: 900px) 420px, 90vw" className="object-cover" />
              </div>
              <span className="absolute -right-1.5 bottom-4.5 flex size-23 items-center justify-center rounded-full border border-solid border-line bg-snow shadow-float">
                <Image src="/brand/red-panda.png" alt="" width={116} height={128} sizes="58px" className="h-14.5 w-auto" />
              </span>
            </div>
          </div>
        )}
      </div>
      {links.length > 0 && (
        <section aria-labelledby="not-found-popular-h" className="border-0 border-t border-solid border-line bg-snow">
          <div className="wrap flex flex-col gap-4.5 pt-10 pb-12">
            <h2 id="not-found-popular-h" className="text-2xl!">
              Most people were looking for
            </h2>
            <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-3.5 p-0">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="flex h-full flex-col gap-1 rounded-md border border-solid border-line bg-paper px-5 py-4.5 text-ink no-underline hover:border-rust hover:text-ink">
                    <strong className="font-display text-lg">{link.title}</strong>
                    <span className="text-[15px] text-muted">{link.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
};
