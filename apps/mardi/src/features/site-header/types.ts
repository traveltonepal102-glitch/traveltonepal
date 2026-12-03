import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { SiteImageSource } from "@ttn/site-data/images";

/**
 * A menu item with a list under it ("Treks"): the desktop dropdown and the phone menu show the same one. An item's
 * `language` is its page's, when it may differ from the page's (a trek not translated yet: "auf Englisch").
 */
export type NavMenu = {
  label: string;
  items: readonly { href: string; title: string; text?: string; image?: SiteImageSource; language?: SiteLanguage }[];
  /** A last link under the list, when the list isn't everything. */
  more?: { href: string; label: string };
  /** A small title above the list, saying what it is. */
  heading?: string;
};
