import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { SiteImageSource } from "@ttn/site-data/images";

/**
 * A menu item with a list under it ("Other treks", "Blogs"): the desktop dropdown and the phone menu show the same one.
 * An item's `language` is its page's, when it may differ from the page's (a trek not translated yet: "auf Englisch").
 */
export type NavMenu = {
  label: string;
  items: readonly { href: string; title: string; text?: string; image?: SiteImageSource; language?: SiteLanguage }[];
  /** The last link, under the list; none when every item is in the list (Tamang has no Treks page). */
  more?: { href: string; label: string };
  /** A small title above the list, saying what it is. */
  heading?: string;
};
