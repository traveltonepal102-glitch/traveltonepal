/**
 * The website's buttons (design: `.btn`): pills, Mukta bold on one line, 46px tall (small: 40px, 14px). A border on
 * every one (transparent where it doesn't show) keeps filled and outlined buttons the same height side by side.
 */
const BASE =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border-[1.5px] border-solid leading-none font-bold whitespace-nowrap no-underline transition-colors duration-200 disabled:cursor-wait disabled:opacity-70";

const SIZES = {
  regular: "min-h-11.5 px-5 text-base",
  small: "min-h-10 px-4 text-sm",
} as const;

const VARIANTS = {
  /** The main action: forest, darker on hover. */
  primary: "border-transparent bg-forest text-snow hover:bg-forest-deep hover:text-snow",
  /** The second action (design: `.btn-outline`): white with the control border, forest on hover. */
  outline: "border-control bg-snow text-night hover:border-forest hover:text-night",
  /** Opens WhatsApp, always with its logo: `whatsapp` green with white words (5:1; the brighter `wa` is for the round icon only). */
  whatsapp: "border-transparent bg-whatsapp text-snow hover:bg-whatsapp-deep hover:text-snow",
  /** The footer's ochre action (Subscribe): night words on sun (6.6:1). */
  sun: "border-transparent bg-sun text-night hover:bg-sun-deep hover:text-night",
  /** The main action on a dark band (night, forest-deep): white, paper on hover. */
  light: "border-transparent bg-snow text-night hover:bg-paper hover:text-night",
  /** The second action on a dark band. */
  outlineOnDark: "border-snow/50 bg-transparent text-snow hover:border-snow hover:bg-white/8 hover:text-snow",
} as const;

export type ButtonVariant = keyof typeof VARIANTS;
export type ButtonSize = keyof typeof SIZES;

/** A button's class names, for a link or a <button>. */
export const buttonClass = (variant: ButtonVariant, size: ButtonSize = "regular") => `${BASE} ${SIZES[size]} ${VARIANTS[variant]}`;

export const primaryButton = buttonClass("primary");
export const outlineButton = buttonClass("outline");
export const whatsAppButton = buttonClass("whatsapp");
export const lightButton = buttonClass("light");
export const outlineOnDarkButton = buttonClass("outlineOnDark");
