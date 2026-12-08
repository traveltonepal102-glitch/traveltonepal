"use client";

import { useActiveSection } from "@/hooks/useActiveSection";

import type { BlogTocLink } from "../types";

/** "On this page" beside the blog (design: `toc`): jumps to each section and marks the one being read in red. */
export const BlogToc = ({ links, label }: { links: readonly BlogTocLink[]; label: string }) => {
  const { active, jumpTo } = useActiveSection(links.map((link) => link.id));

  return (
    <nav aria-label={label} className="flex flex-col gap-3">
      <p className="text-[13px] leading-4.5 font-semibold tracking-[0.2em] text-muted uppercase">{label}</p>
      <ul className="flex flex-col">
        {links.map((link) => {
          const isActive = link.id === active;
          return (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => jumpTo(link.id)}
                className={`flex min-h-10 items-center border-0 border-l-2 border-solid px-3 py-2 text-[15px] leading-5.5 font-semibold no-underline hover:text-rhodo ${isActive ? "border-rhodo text-rhodo" : "border-line text-text"}`}
              >
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
