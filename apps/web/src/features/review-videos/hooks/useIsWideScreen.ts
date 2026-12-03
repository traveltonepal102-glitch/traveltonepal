import { useSyncExternalStore } from "react";

/** Tailwind's `md` breakpoint: from here the home section shows the big player beside the trekker's words. */
const WIDE = "(min-width: 768px)";

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/** True on tablets and desktops, false on phones, undefined before the browser is read (server render, hydration). */
export const useIsWideScreen = (): boolean | undefined =>
  useSyncExternalStore(subscribe, () => window.matchMedia(WIDE).matches, () => undefined);
