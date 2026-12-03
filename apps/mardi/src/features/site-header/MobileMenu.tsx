"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { useEffect, useId, useRef, useState } from "react";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { MOBILE_MENU_WORDS } from "./navWords";
import type { NavMenu } from "./types";

type MobileMenuProps = {
  menus: readonly NavMenu[];
  links: readonly { href: string; label: string }[];
  /** Under the links: the language menu (nothing for a website with one language). */
  languageSwitch: ReactNode;
  /** At the bottom of the panel: the WhatsApp and email buttons. */
  children: ReactNode;
};

/** Where the header shows the full menu instead (design: wider than 1000px). */
const WIDE_SCREEN = "(min-width: 1001px)";
const ROW =
  "flex min-h-13 w-full items-center justify-between gap-3 border-0 border-b border-solid border-rule text-[15px] font-bold tracking-[0.02em] text-night uppercase no-underline hover:text-forest";

/**
 * The menu on phones and tablets: a button that opens the links in a panel from the right, over the dimmed page (a modal
 * dialog: focus stays in it, Escape closes it and focus goes back to the button). "Treks" folds open with the list of
 * treks. A link chosen, a tap beside the panel, or the screen growing wide enough for the full menu closes it.
 */
export const MobileMenu = ({ menus, links, languageSwitch, children }: MobileMenuProps) => {
  const language = useLanguage();
  const words = MOBILE_MENU_WORDS[language];
  const dialog = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();
  // The panel's contents are rendered only while it is open (they would weigh on every page otherwise), so the dialog
  // opens once they are there: that is where showModal() puts the focus (the close button).
  const open = () => setIsOpen(true);
  const close = () => dialog.current?.close();
  // The panel fills the dialog, so a click on the dialog itself landed on the dimmed page beside it.
  const closeOnLinkOrBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget || (event.target instanceof Element && event.target.closest("a"))) close();
  };

  useEffect(() => {
    if (!isOpen) return;
    if (!dialog.current?.open) dialog.current?.showModal();
    const wide = window.matchMedia(WIDE_SCREEN);
    const closeWhenWide = () => wide.matches && dialog.current?.close();
    wide.addEventListener("change", closeWhenWide);
    return () => wide.removeEventListener("change", closeWhenWide);
  }, [isOpen]);

  return (
    <>
      <button type="button" onClick={open} aria-label={words.menu} aria-expanded={isOpen} aria-controls={id} className="inline-flex size-11 flex-none cursor-pointer items-center justify-center rounded-full border border-solid border-line bg-snow text-night hover:border-forest min-[1001px]:hidden">
        <TrailIcon name="menu" size={22} className="[stroke-width:2]" />
      </button>
      <dialog
        id={id}
        ref={dialog}
        aria-label={words.menu}
        onClose={() => setIsOpen(false)}
        onClick={closeOnLinkOrBackdrop}
        className="m-0 ml-auto h-dvh max-h-none w-[min(24rem,calc(100%-3rem))] max-w-none overscroll-contain border-0 bg-snow p-0 text-text transition-transform duration-200 backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-night/55 starting:translate-x-full motion-reduce:transition-none"
      >
        {isOpen && (
        <div className="flex min-h-full flex-col gap-6 px-5 pt-3 pb-6">
          <div className="flex items-center justify-between">
            <p className="eyebrow">{words.menu}</p>
            {/* The first thing focusable: where showModal() puts the focus. */}
            <button type="button" onClick={close} aria-label={words.close} className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-solid border-line bg-snow text-night hover:border-forest">
              <TrailIcon name="close" size={22} />
            </button>
          </div>

          <nav aria-label={words.mainMenu}>
            <ul className="m-0 flex list-none flex-col p-0">
              {menus
                .filter((menu) => menu.items.length > 0)
                .map((menu) => (
                  <li key={menu.label}>
                    <details name={`${id}-lists`} className="group">
                      <summary className={`${ROW} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
                        {menu.label}
                        <TrailIcon name="chevron" size={18} className="text-label transition-transform group-open:rotate-180" />
                      </summary>
                      <ul className="m-0 flex list-none flex-col gap-0.5 border-0 border-b border-solid border-rule py-2">
                        {menu.items.map((item) => (
                          <li key={item.title}>
                            <Link href={item.href} className="flex min-h-11 flex-col justify-center rounded-[10px] px-2 py-1.5 no-underline hover:bg-shade">
                              <span lang={item.language && item.language !== language ? item.language : undefined} className="text-base leading-5.5 font-bold text-night">
                                {item.title}
                              </span>
                              {item.text && <span className="text-fine text-muted">{item.text}</span>}
                              {item.language && <OtherLanguageLabel itemLanguage={item.language} pageLanguage={language} className="self-start" />}
                            </Link>
                          </li>
                        ))}
                        {menu.more && (
                          <li>
                            <Link href={menu.more.href} className="inline-flex min-h-11 items-center gap-1.5 px-2 font-bold no-underline">
                              {menu.more.label}
                              <TrailIcon name="arrow" size={16} />
                            </Link>
                          </li>
                        )}
                      </ul>
                    </details>
                  </li>
                ))}
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={ROW}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {languageSwitch}

          <div className="mt-auto flex flex-col gap-2.5">{children}</div>
        </div>
        )}
      </dialog>
    </>
  );
};
