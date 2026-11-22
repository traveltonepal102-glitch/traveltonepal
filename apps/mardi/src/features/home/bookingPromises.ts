import type { HomePoint } from "./types";

/** Every trek is private and starts on the day the trekker picks (decided 2026-10-27). */
const PRIVATE_TREK = "Private trek on your own dates";

/**
 * The true lines under the booking card's buttons (design: ✦ list): the private trek always, and the licensed guide
 * (with porters) only when the trek's "What's included" says so. Nothing is claimed that the trek's data doesn't say.
 */
export const bookingPromisesOf = (included: readonly HomePoint[]): string[] => {
  const text = included.map((point) => `${point.title} ${point.text}`).join(" ");
  const hasLicensedGuide = /\blicen[cs]ed\b/i.test(text) && /\bguides?\b/i.test(text);
  if (!hasLicensedGuide) return [PRIVATE_TREK];
  return [PRIVATE_TREK, /\bporters?\b/i.test(text) ? "Licensed guide and porters" : "Licensed guide"];
};
