import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { routesOf } from "@/lib/routes";

import { NOT_FOUND_WORDS } from "../notFoundWords";

/** A search of the travel guides (design: 404 page): a plain form that opens the Travel guides page with the words (`?q=`). */
export const NotFoundSearch = ({ language }: { language: SiteLanguage }) => {
  const words = NOT_FOUND_WORDS[language].search;
  return (
    <form role="search" action={routesOf(language).blogs} method="get" className="flex max-w-130 flex-wrap gap-2">
      <label htmlFor="not-found-q" className="sr-only">
        {words.label}
      </label>
      <input
        id="not-found-q"
        name="q"
        type="search"
        required
        maxLength={80}
        placeholder={words.placeholder}
        className="min-h-13 flex-[1_1_260px] rounded-md border-[1.5px] border-solid border-field bg-snow px-4 font-[inherit] text-base"
      />
      <button type="submit" className="inline-flex min-h-13 cursor-pointer items-center justify-center gap-2 rounded-md border-0 bg-night px-5.5 font-[inherit] font-bold text-snow hover:bg-night-raised">
        <TrailIcon name="search" size={18} />
        {words.button}
      </button>
    </form>
  );
};
