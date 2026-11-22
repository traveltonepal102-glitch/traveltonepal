/** A header menu link (design: `.navlink`): bold capitals, 15px, 44px tall; without its colour, see navLinkColour. */
export const NAV_LINK =
  "inline-flex min-h-11 items-center gap-1 text-[15px] leading-none font-bold tracking-[0.02em] whitespace-nowrap uppercase no-underline hover:text-forest";

/** The page shown is marked in forest (design: `.navlink[aria-current="page"]`); the other links are in night. */
export const navLinkColour = (isCurrent: boolean) => (isCurrent ? "text-forest" : "text-night");
