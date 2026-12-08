import { sectionNumber } from "../legalPages";
import type { LegalDoc } from "../types";
import { LegalBlocks } from "./LegalBlocks";

type LegalSectionsProps = { doc: LegalDoc; textLang?: string };

/**
 * The numbered sections. Most pages: one under the other between hairlines, the number large and red in the margin
 * (design: Terms, Privacy, Cookies). The Impressum: a card per section, two across, a card with a table (the
 * registers) as wide as both.
 */
export const LegalSections = ({ doc, textLang }: LegalSectionsProps) => {
  if (doc.slug === "impressum") {
    return (
      <ul className="grid gap-4.5 md:grid-cols-2">
        {doc.sections.map((section, index) => (
          <li
            key={section.id}
            id={section.id}
            lang={textLang}
            className={`flex min-w-0 flex-col gap-3.5 rounded-lg border border-solid border-line p-5 md:p-7 ${section.blocks.some((block) => block.type === "table") ? "md:col-span-2" : ""}`}
          >
            <h2 className="flex items-baseline gap-3 text-xl leading-6.5">
              <span className="flex-none text-sm text-rhodo">{sectionNumber(index)}</span>
              {section.heading}
            </h2>
            <LegalBlocks blocks={section.blocks} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div>
      {doc.sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          lang={textLang}
          aria-labelledby={`${section.id}-h`}
          className="flex flex-col gap-2 border-0 border-t border-solid border-line py-8 sm:flex-row sm:gap-7"
        >
          <span aria-hidden="true" className="flex-none font-display text-[34px] leading-none font-bold text-rhodo sm:w-16">
            {sectionNumber(index)}
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <h2 id={`${section.id}-h`} className="text-[26px] leading-8 max-sm:text-2xl">
              {section.heading}
            </h2>
            <LegalBlocks blocks={section.blocks} />
          </div>
        </section>
      ))}
    </div>
  );
};
