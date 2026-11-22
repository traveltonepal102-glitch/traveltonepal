"use client";

import { useActiveSection } from "@/hooks/useActiveSection";

import type { LegalSection } from "../types";

/** "On this page" beside the text (design: `.toc`): the numbered sections on a left hairline, the one being read on tint and in bold. Stays in view on wide screens. */
export const LegalToc = ({ sections }: { sections: readonly Pick<LegalSection, "id" | "heading">[] }) => {
  const { active, jumpTo } = useActiveSection(sections.map((section) => section.id));

  return (
    <nav aria-labelledby="legal-toc-h" className="lg:sticky lg:top-4 print:hidden">
      <p id="legal-toc-h" className="eyebrow px-3 pb-2">
        On this page
      </p>
      <ol>
        {sections.map((section, index) => {
          const isActive = section.id === active;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => jumpTo(section.id)}
                className={`flex min-h-11 items-center border-0 border-l-2 border-solid px-3 py-2 text-[15px] leading-[1.4] no-underline ${isActive ? "border-forest bg-tint font-bold text-night hover:text-night" : "border-rule text-text-soft hover:border-tint-line hover:text-night"}`}
              >
                {index + 1}. {section.heading}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
