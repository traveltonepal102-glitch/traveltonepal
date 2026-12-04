/**
 * The design's buttons (canvas "Tamang Heritage Trail Website", `.btn`): at least 50px tall, 4px corners, Mulish 600 at
 * 15px, a 1.5px border that each kind colours. The names are the ones the region websites share; the looks are Tamang's.
 */
const BASE =
  "inline-flex min-h-12.5 cursor-pointer items-center justify-center gap-2.5 rounded-md border-[1.5px] border-solid px-5.5 text-center font-body text-[15px] leading-[1.2] font-semibold no-underline transition-colors";

/** The main action (design: b-clay, "Enquire about your dates"): clay with white words (6.3:1). */
export const primaryButton = `${BASE} border-transparent bg-rust text-snow hover:bg-rust-deep hover:text-snow`;

/** Opens WhatsApp (design: b-clay, "WhatsApp us"): the clay button, with WhatsApp's logo as every WhatsApp link shows it. */
export const whatsAppButton = primaryButton;

/** The clay button on charcoal grounds and photos (design: b-clay in the plan band). */
export const pandaButton = primaryButton;

/** A second action on a light ground (design: b-line): an ink outline that fills with ink on hover. */
export const outlineButton = `${BASE} border-ink bg-transparent text-ink hover:bg-ink hover:text-paper`;

/** A quiet button on a light ground (Share, Download): a hairline border that turns ink. */
export const quietButton = `${BASE} min-h-11 border-line bg-snow px-4 text-ink hover:border-ink hover:text-ink`;

/** On charcoal (design: b-ghost, "Price per person"): a stone outline with cream words that brightens on hover. */
export const outlineOnDarkButton = `${BASE} border-stone bg-transparent text-on-night hover:border-on-night hover:text-snow`;

/** Cream on charcoal (design: b-cream, "Send an enquiry", "See the 7 days"). */
export const creamButton = `${BASE} border-transparent bg-paper text-night hover:bg-snow hover:text-night`;

/** A pill that toggles (topic chips, "Open all days"). */
export const pillButton = `${BASE} min-h-11.5 rounded-full border-ink bg-transparent px-5 text-ink hover:bg-sand hover:text-ink`;

/** Opens WhatsApp (design: b-clay in the header and the phone menu); always with WhatsApp's logo. */
export const waButton = primaryButton;

/** Opens Viber (design: b-line in the header). */
export const viberButton = outlineButton;

/** Writes an email (design: b-line in the header). */
export const emailButton = outlineButton;

/** "Enquire" and "Book now" (design: b-clay). */
export const bookButton = primaryButton;

/** A second action on white (design: b-line, "Download map (PDF)", "All reviews on Google"). */
export const ghostButton = outlineButton;

/** On a light card, the way out to another site ("Open in Google Maps"): charcoal with cream words. */
export const darkButton = `${BASE} border-transparent bg-night text-on-night hover:bg-night-raised hover:text-snow`;
