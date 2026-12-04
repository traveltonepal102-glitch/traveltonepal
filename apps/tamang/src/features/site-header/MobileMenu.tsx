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
  /** At the bottom of the panel: the WhatsApp, Viber and email buttons. */
  children: ReactNode;
};

/** Where the header shows the full menu instead (Tailwind's lg). */
const WIDE_SCREEN = "(min-width: 1100px)";
const ROW = "flex min-h-13 w-full items-center justify-between gap-3 border-0 border-b border-solid border-line-soft font-display text-[17px] leading-[1.2] font-semibold text-ink no-underline hover:text-rust";
/** The square button that opens and closes the menu (design: 48px, an ink outline). */
const SQUARE_BUTTON = "inline-flex size-12 flex-none cursor-pointer items-center justify-center rounded-md border-[1.5px] border-solid border-ink bg-snow text-ink hover:bg-paper";

/**
 * The menu on phones and tablets (design: the menu button and the panel of links under the header): a panel from the
 * top over the dimmed page (a modal dialog: focus stays in it, Escape closes it and focus goes back to the button), the
 * links in rows, then the WhatsApp, Viber and email buttons. "Treks" folds open when the website has several. A link
 * chosen, a tap beside the panel, or the screen growing wide enough for the full menu closes it.
 */
export const MobileMenu = ({ menus, links, children }: MobileMenuProps) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();
  const language = useLanguage();
  const words = MOBILE_MENU_WORDS[language];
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
      <button type="button" onClick={open} aria-label={words.menu} aria-expanded={isOpen} aria-controls={id} className={`${SQUARE_BUTTON} min-[1100px]:hidden`}>
        <TrailIcon name="menu" size={22} />
      </button>
      <dialog
        id={id}
        ref={dialog}
        aria-label={words.menu}
        onClose={() => setIsOpen(false)}
        onClick={closeOnLinkOrBackdrop}
        className="m-0 mb-auto max-h-dvh w-full max-w-none overflow-y-auto overscroll-contain border-0 border-b border-solid border-line bg-snow p-0 text-ink transition-[translate,opacity] duration-200 backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-night/50 starting:-translate-y-4 starting:opacity-0 motion-reduce:transition-none"
      >
        {isOpen && (
        <div className="wrap flex flex-col gap-2 pt-4.5 pb-5">
          <div className="flex items-center justify-between">
            <p className="eyebrow text-muted!">{words.menu}</p>
            {/* The first thing focusable: where showModal() puts the focus. */}
            <button type="button" onClick={close} aria-label={words.close} className={SQUARE_BUTTON}>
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
                        <TrailIcon name="chevron" size={18} className="transition-transform group-open:rotate-180" />
                      </summary>
                      <ul className="m-0 flex list-none flex-col gap-0.5 border-0 border-b border-solid border-line-soft py-2 pl-3">
                        {menu.items.map((item) => (
                          <li key={item.title}>
                            <Link href={item.href} className="flex min-h-11 flex-col justify-center rounded-md px-2 py-1.5 no-underline hover:bg-tint">
                              <span lang={item.language && item.language !== language ? item.language : undefined} className="leading-5.5 font-semibold text-ink">
                                {item.title}
                              </span>
                              {item.language && <OtherLanguageLabel itemLanguage={item.language} pageLanguage={language} className="self-start" />}
                              {item.text && <span className="text-sm leading-5 text-muted">{item.text}</span>}
                            </Link>
                          </li>
                        ))}
                        {menu.more && (
                          <li>
                          <Link href={menu.more.href} className="inline-flex min-h-11 items-center gap-1.5 px-2 font-semibold no-underline">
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

          <div className="mt-3.5 flex flex-wrap gap-2">{children}</div>
        </div>
        )}
      </dialog>
    </>
  );
};
