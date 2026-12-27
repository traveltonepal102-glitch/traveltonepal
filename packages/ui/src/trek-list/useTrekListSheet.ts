import { useEffect, useEffectEvent, useRef } from "react";

/** Tailwind's `lg`: from here up the filters stand beside the treks, not in a sheet. */
const DESKTOP_QUERY = "(min-width: 64rem)";

/**
 * The filters as a phone's sheet while it is open: the page behind doesn't scroll, focus moves in, stays in and goes
 * back to the button that opened it, Escape closes it, and so does widening the window to a laptop's.
 */
export const useTrekListSheet = (isOpen: boolean, onClose: () => void) => {
  const sheet = useRef<HTMLElement>(null);
  const firstFocus = useRef<HTMLButtonElement>(null);
  const close = useEffectEvent(onClose);

  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement;
    const root = document.documentElement;
    const { overflow } = root.style;
    root.style.overflow = "hidden";
    firstFocus.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key !== "Tab" || !sheet.current) return;
      const controls = [...sheet.current.querySelectorAll<HTMLElement>("a[href], button, input")].filter((control) => control.getClientRects().length > 0);
      const edge = event.shiftKey ? controls[0] : controls.at(-1);
      if (document.activeElement !== edge) return;
      event.preventDefault();
      (event.shiftKey ? controls.at(-1) : controls[0])?.focus();
    };
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const handleWidth = () => desktop.matches && close();
    document.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", handleWidth);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", handleWidth);
      root.style.overflow = overflow;
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, [isOpen]);

  return { sheet, firstFocus };
};
