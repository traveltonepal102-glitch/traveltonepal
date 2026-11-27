const BASE = "inline-flex items-center justify-center gap-2.5 font-bold no-underline transition-colors";

/** The main action, in rust with white words (design: "Book this trek", "Check my date"): one per view. */
export const primaryButton = `${BASE} min-h-12 rounded-md bg-rust px-5.5 text-snow hover:bg-rust-deep hover:text-snow`;

/**
 * Opens WhatsApp (design: "Check this date on WhatsApp", "WhatsApp Sandip"): the primary button with WhatsApp's logo, as
 * every link that opens WhatsApp shows it.
 */
export const whatsAppButton = primaryButton;

/** The panda-orange button on dark grounds and photos (design: "See the itinerary"), ink words on it (5.4:1). */
export const pandaButton = `${BASE} min-h-12 rounded-md bg-panda px-6 text-ink hover:bg-panda-deep hover:text-ink`;

/** A second action on a light ground: an ink outline (design: "Send another enquiry", "Only necessary"). */
export const outlineButton = `${BASE} min-h-12 rounded-md border-[1.5px] border-solid border-ink bg-snow px-5 text-ink hover:bg-sand hover:text-ink`;

/** A quiet button on a light ground (Share, Download): a hairline border. */
export const quietButton = `${BASE} min-h-11 rounded-md border border-solid border-line bg-snow px-4 text-[15px] text-ink hover:border-ink hover:text-ink`;

/** On a dark ground or a photo (design: "Route map" in the hero). */
export const outlineOnDarkButton = `${BASE} min-h-12 rounded-md border-[1.5px] border-solid border-white/70 px-5.5 text-snow hover:bg-white/10 hover:text-snow`;

/** A pill that toggles (design: "Open all days", topic chips). */
export const pillButton = `${BASE} min-h-11.5 cursor-pointer rounded-full border-[1.5px] border-solid border-ink bg-transparent px-5 text-[15px] text-ink hover:bg-sand`;
