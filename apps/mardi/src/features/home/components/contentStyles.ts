import { buttonClass } from "@/components/ui/buttonStyles";

/**
 * The trek page's content blocks as the approved booking-style design spaces them (V2Home.dc.html). Their looks are the
 * theme's utilities (`section-heading`, `card`, `eyebrow`, `icon-box`, `text-small`, `text-fine`) and `buttonClass`;
 * the names below are those, for the files that import them.
 */

/** `.sec`: a section of the column, 40px under the one before; a jump to it stops below the menu that stays in view. */
export const SECTION = "scroll-mt-18 pt-10";

/** `.sh`: a section's heading. */
export const SECTION_TITLE = "section-heading";

/** A small heading inside a section ("What's included", a guide's name): 17px, a little under the theme's h3. */
export const SUBHEADING = "text-[17px] leading-[1.4]";

/** A heading row: the section's heading with its button at the far end. */
export const HEADING_ROW = "flex flex-wrap items-center justify-between gap-2.5";

/** `.label`, `.card`, `.small` and `.xs`. */
export const LABEL = "eyebrow m-0";
export const CARD = "card";
export const SMALL = "text-small";
export const XS = "text-fine";

/** `.btn-primary.btn-sm` and `.btn-outline.btn-sm`. */
export const PRIMARY_PILL_SM = buttonClass("primary", "small");
export const OUTLINE_PILL_SM = buttonClass("outline", "small");
