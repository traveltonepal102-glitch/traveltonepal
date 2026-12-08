const BASE = "inline-flex items-center justify-center gap-2.5 font-semibold no-underline transition-colors";

/** The main action, in Rhododendron Red: 6px corners as the logo guidelines' buttons. */
export const primaryButton = `${BASE} min-h-12 rounded-brand bg-rhodo px-6 text-white hover:bg-rhodo-deep hover:text-white`;

/** Opens WhatsApp: always with its logo. */
export const whatsAppButton = `${BASE} min-h-12 rounded-brand bg-whatsapp px-6 text-white hover:bg-whatsapp-deep hover:text-white`;

export const outlineButton = `${BASE} min-h-12 rounded-brand border-[1.5px] border-solid border-rhodo bg-transparent px-6 text-rhodo hover:bg-rhodo-tint`;

/** A quiet button on a light background (the header's Email, Share): a hairline border that turns red on hover. */
export const quietButton = `${BASE} min-h-11 rounded-full border-[1.5px] border-solid border-line bg-white px-5 text-[15px] text-rhodo hover:border-rhodo`;

/** The header's WhatsApp pill (Plan my trek): always with its logo. */
export const whatsAppPill = `${BASE} min-h-11 rounded-full bg-whatsapp px-5 text-[15px] text-white hover:bg-whatsapp-deep hover:text-white`;

/** On a dark background (charcoal bands, the red plan band, a photo under its veil). */
export const outlineOnDarkButton = `${BASE} min-h-12 rounded-brand border-[1.5px] border-solid border-white/60 px-6 text-white hover:bg-white/10 hover:text-white`;
