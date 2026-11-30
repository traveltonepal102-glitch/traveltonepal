"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { NAV_LINK, navLinkColour } from "./navStyles";
import type { NavMenu } from "./types";

type NavDropdownProps = NavMenu & {
  /** The page shown is one of its links: underlined like a current menu link. */
  isCurrent?: boolean;
  /** The link in the list that is the page shown. */
  currentHref?: string;
};

/** A menu item that opens a list of links with their photos (loaded only once it is open): closes on Escape, a click outside or a link chosen. Left out with nothing to list. */
export const NavDropdown = ({ label, items, more, heading, isCurrent = false, currentHref }: NavDropdownProps) => {
  const language = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const closeOutside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  if (items.length === 0) return null;
  const close = () => setIsOpen(false);

  return (
    <div
      ref={root}
      className="relative"
      onBlur={(event) => {
        // Tabbing past the list closes it; a click on empty space is the pointer's job above.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={isOpen}
        aria-controls={isOpen ? panelId : undefined}
        onClick={() => setIsOpen((open) => !open)}
        className={`${NAV_LINK} ${navLinkColour(isCurrent)} cursor-pointer border-0 bg-transparent p-0 font-[inherit] aria-expanded:text-forest`}
      >
        {label}
        <TrailIcon name="chevron" size={14} className={`transition-transform duration-200 [stroke-width:2.4] ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && (
        <div id={panelId} className="absolute top-full left-0 z-40 mt-2 flex max-h-[75vh] w-96 flex-col overflow-y-auto rounded-xl border border-solid border-rule bg-snow p-2 text-text shadow-raised">
          {heading && <p className="eyebrow px-2 pt-2 pb-1.5">{heading}</p>}
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.title}>
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={item.href === currentHref ? "page" : undefined}
                  className="flex items-center gap-3 rounded-[10px] p-2 no-underline hover:bg-shade aria-[current=page]:bg-tint"
                >
                  <span className="relative flex h-12 w-16 flex-none items-center justify-center overflow-hidden rounded-lg bg-tint text-forest/50">
                    {/* Decorative: the title is right beside it. */}
                    {item.image ? <SiteImage image={{ ...item.image, alt: "" }} sizes="64px" className="object-cover" /> : <TrailIcon name="mountain" size={24} />}
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span lang={item.language && item.language !== language ? item.language : undefined} className="text-base leading-5.5 font-bold text-night">
                      {item.title}
                    </span>
                    {item.text && <span className="text-fine font-normal text-muted">{item.text}</span>}
                    {item.language && <OtherLanguageLabel itemLanguage={item.language} pageLanguage={language} className="self-start" />}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {more && (
            <Link href={more.href} onClick={close} className="mt-1 inline-flex min-h-11 flex-none items-center justify-center gap-1.5 border-0 border-t border-solid border-rule px-3 text-[15px] font-bold no-underline">
              {more.label}
              <TrailIcon name="arrow" size={16} />
            </Link>
          )}
        </div>
      )}
    </div>
  );
};
