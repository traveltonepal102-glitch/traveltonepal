/**
 * The Treks page's look comes from the website: its `treksTheme.ts` sets these variables on the page, and the shared
 * parts here use nothing else. --tl-accent (buttons, links), --tl-accent-deep (hover), --tl-tint, --tl-band (the dark
 * top), --tl-band-accent, --tl-page, --tl-line, --tl-field, --tl-ink, --tl-text, --tl-muted, --tl-wa (WhatsApp's text),
 * --tl-radius (cards) and --tl-control (buttons and fields).
 */
export const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--tl-ink)";

export const ACCENT_BUTTON = `inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-(--tl-control) border-0 bg-(--tl-accent) font-[inherit] font-bold text-white no-underline hover:bg-(--tl-accent-deep) hover:text-white ${FOCUS}`;

export const QUIET_BUTTON = `inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-(--tl-control) border border-solid border-(--tl-field) bg-white font-[inherit] font-bold text-(--tl-ink) no-underline hover:border-(--tl-accent) hover:text-(--tl-ink) ${FOCUS}`;

export const TEXT_BUTTON = `cursor-pointer border-0 bg-transparent p-0 font-[inherit] text-sm font-bold text-(--tl-accent) hover:underline ${FOCUS}`;

/** The trek's name in a card: its link covers the card, so the whole card opens the trek. */
export const TREK_CARD_LINK = "text-(--tl-ink) no-underline outline-none after:absolute after:inset-0 group-hover:text-(--tl-accent)";
