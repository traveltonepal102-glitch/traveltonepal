import type { HomePoint } from "./types";

/** A true line under the booking card's buttons; its words are in the page's language (BOOKING_WORDS.card.promises). */
export type BookingPromise = "private" | "guide" | "guidePorters";

/**
 * The true lines under the booking card's buttons (design: ✦ list): the private trek always (every trek is private and
 * starts on the day the trekker picks, decided 2026-10-27), and the licensed guide (with porters) only when the trek's
 * "What's included" says so, in English or German. Nothing is claimed that the trek's data doesn't say.
 */
export const bookingPromisesOf = (included: readonly HomePoint[]): BookingPromise[] => {
  const text = included.map((point) => `${point.title} ${point.text}`).join(" ");
  const hasLicensedGuide = /\blicen[cs]ed\b|lizenziert/i.test(text) && /\bguides?\b/i.test(text);
  if (!hasLicensedGuide) return ["private"];
  return ["private", /\bporters?\b|träger/i.test(text) ? "guidePorters" : "guide"];
};
