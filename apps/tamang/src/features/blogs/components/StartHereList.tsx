import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { BLOGS_WORDS } from "../blogsWords";
import type { BlogListItem } from "../types";

/**
 * "New here? Start with these" on the charcoal top (the admin's "Start here" order): each guide with its number in the
 * design's light Josefin figures, joined by hairlines.
 */
export const StartHereList = async ({ guides }: { guides: readonly BlogListItem[] }) => {
  const language = await currentLanguage();

  return (
    <nav aria-labelledby="start-here-h" className="flex flex-col">
      <h2 id="start-here-h" className="eyebrow pb-2 text-[13px] text-rose">
        {BLOGS_WORDS[language].startHere}
      </h2>
      <ol className="m-0 flex list-none flex-col p-0">
        {guides.map((guide, index) => (
          <li key={guide.slug} className="border-0 border-t border-solid border-night-line">
            <Link href={guide.href} className="flex min-h-13 items-center gap-4 py-2 font-semibold text-on-night no-underline hover:text-rose">
              <span aria-hidden="true" className="w-7 flex-none font-display text-[22px] leading-none font-light text-rose">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span lang={guide.language}>{guide.title}</span>
              <OtherLanguageLabel itemLanguage={guide.language} pageLanguage={language} className="flex-none" />
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
};
