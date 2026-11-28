const BASE = "inline-flex items-center justify-center gap-2.5 font-bold no-underline transition-colors";

/** The main action, in rust with white words (design: "Book this trek", "Check my date"): one per view. */
export const primaryButton = `${BASE} min-h-12 rounded-md bg-rust px-5.5 text-snow hover:bg-rust-deep hover:text-snow`;

/**
 * Opens WhatsApp (design: "Check this date on WhatsApp", "WhatsApp Sandip"): the primary button with WhatsApp's logo, as
 * every link that opens WhatsApp shows it.
 */
export const whatsAppButton = primaryButton;

/**
 * The panda-orange button on dark grounds and photos (design: "See the itinerary"), with white words (the user's choice
 * on 2026-11-28, knowing white on panda is 3.5:1, under the 4.5:1 that WCAG AA asks of 15px text).
 */
export const pandaButton = `${BASE} min-h-12 rounded-md bg-panda px-6 text-snow hover:bg-panda-deep hover:text-snow`;

/** A second action on a light ground: an ink outline (design: "Send another enquiry", "Only necessary"). */
export const outlineButton = `${BASE} min-h-12 rounded-md border-[1.5px] border-solid border-ink bg-snow px-5 text-ink hover:bg-sand hover:text-ink`;

/** A quiet button on a light ground (Share, Download): a hairline border. */
export const quietButton = `${BASE} min-h-11 rounded-md border border-solid border-line bg-snow px-4 text-[15px] text-ink hover:border-ink hover:text-ink`;

/** On a dark ground or a photo (design: "Route map" in the hero). */
export const outlineOnDarkButton = `${BASE} min-h-12 rounded-md border-[1.5px] border-solid border-white/70 px-5.5 text-snow hover:bg-white/10 hover:text-snow`;

/** A pill that toggles (design: "Open all days", topic chips). */
export const pillButton = `${BASE} min-h-11.5 cursor-pointer rounded-full border-[1.5px] border-solid border-ink bg-transparent px-5 text-[15px] text-ink hover:bg-sand`;

/** The trip page's buttons (design: .btn, 50px tall, 15px bold words). */
const TRIP = `${BASE} min-h-12.5 rounded-md px-6 text-[15px]`;

/** Opens WhatsApp in its own green, ink words (design: btn-wa); always with WhatsApp's logo. */
export const waButton = `${TRIP} bg-whatsapp text-ink hover:bg-whatsapp-deep hover:text-ink`;

/** Opens Viber in its own purple (design: btn-vb). */
export const viberButton = `${TRIP} bg-viber text-snow hover:bg-viber-deep hover:text-snow`;

/** Writes an email (design: btn-em). */
export const emailButton = `${TRIP} bg-rust text-snow hover:bg-mahogany hover:text-snow`;

/** "Book this trek" and "Book now" (design: btn-book): a panda pill with a soft orange shadow and white words, as pandaButton. */
export const bookButton = `${TRIP} rounded-full bg-panda text-snow shadow-[0_1px_2px_rgba(20,17,15,.06),0_6px_16px_rgba(222,101,40,.28)] hover:bg-rust hover:text-snow`;

/** A second action on white (design: btn-ghost): an ink outline that turns fur. */
export const ghostButton = `${TRIP} border-[1.5px] border-solid border-ink bg-snow text-ink hover:bg-fur hover:text-ink`;

/** On a light card, the way out to another site (design: btn-dark, "Open in Google Maps"). */
export const darkButton = `${TRIP} bg-ink text-snow hover:bg-night hover:text-snow`;
