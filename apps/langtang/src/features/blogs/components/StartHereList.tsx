import Image from "next/image";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { BLOGS_WORDS } from "../blogsWords";
import type { BlogListItem } from "../types";

/** "New here? Start with these" beside the page's title (design: Blog), on night, each guide with its number. */
export const StartHereList = async ({ guides }: { guides: readonly BlogListItem[] }) => {
  const language = await currentLanguage();

  return (
    <aside aria-labelledby="start-here-h" className="flex-[1_1_340px] rounded-lg bg-night p-6 text-on-night">
      <div className="flex items-center gap-3">
        <Image src="/brand/red-panda.png" alt="" width={116} height={128} sizes="44px" className="size-11 object-contain" />
        <h2 id="start-here-h" className="text-[22px]! leading-tight! font-bold! text-snow">
          {BLOGS_WORDS[language].startHere}
        </h2>
      </div>
      <ol className="mt-4 flex list-none flex-col p-0">
        {guides.map((guide, index) => (
          <li key={guide.slug} className="border-0 border-t border-solid border-night-line">
            <Link href={guide.href} className="flex min-h-15 items-center gap-3.5 py-2 font-bold text-snow no-underline hover:text-panda">
              <span aria-hidden="true" className="inline-flex size-8.5 flex-none items-center justify-center rounded-full bg-panda font-display font-extrabold text-ink">
                {index + 1}
              </span>
              <span lang={guide.language}>{guide.title}</span>
              <OtherLanguageLabel itemLanguage={guide.language} pageLanguage={language} className="flex-none" />
            </Link>
          </li>
        ))}
      </ol>
    </aside>
  );
};
