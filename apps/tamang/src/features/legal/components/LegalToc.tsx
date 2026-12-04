"use client";

import { useActiveSection } from "@/hooks/useActiveSection";

import type { LegalSection } from "../types";

/** "On this page" (design: the legal boards' white box): the sections, the one being read marked as the page scrolls. */
type LegalTocProps = {
  sections: readonly Pick<LegalSection, "id" | "heading">[];
  /** "On this page", in the page's language. */
  label: string;
};

export const LegalToc = ({ sections, label }: LegalTocProps) => {
  const { active, jumpTo } = useActiveSection(sections.map((section) => section.id));
  return (
    <nav aria-labelledby="legal-toc-h" className="flex flex-col gap-0.5 rounded-md border border-solid border-line bg-snow px-5 py-4.5">
      <span id="legal-toc-h" className="eyebrow pb-2 text-xs! text-muted!">
        {label}
      </span>
      <ol className="m-0 flex list-none flex-col gap-0.5 p-0">
        {sections.map((section) => {
          const isCurrent = section.id === active;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                onClick={() => jumpTo(section.id)}
                aria-current={isCurrent ? "location" : undefined}
                className={`flex min-h-10 items-center rounded-sm px-3 py-1.5 text-[15px] leading-snug no-underline ${
                  isCurrent ? "bg-tint font-bold text-mahogany shadow-[inset_2px_0_0_var(--color-rust)]" : "font-medium text-ink hover:bg-paper hover:text-rust"
                }`}
              >
                {section.heading}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
