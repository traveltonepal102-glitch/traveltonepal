import type { readTrekForm } from "../schemas/trekSchema";

type TrekForm = ReturnType<typeof readTrekForm>;

/** The ids of the trek's days and group prices, in order, as the main language's save left them. */
export type TrekListIds = { dayIds: string[]; priceIds: string[] };

/**
 * What every language of a trek shares, saved on the trek itself (save_trek's p_trek): a translation keeps the
 * main language's. The rest of the form is that language's text (p_text). Keep in step with treksRepository.saveTrek.
 */
const SHARED_KEYS = [
  "slug",
  "regionId",
  "routeRegionIds",
  "status",
  "difficulty",
  "grade",
  "days",
  "maxAltitudeM",
  "distanceKm",
  "seasons",
  "tags",
  "isPopular",
  "photos",
  "introPhotoId",
  "mapPlace",
  "myMapsId",
  "similarTrekIds",
  "articleIds",
  "sharedSectionsShown",
  "sectionOrder",
  "optionalHighPointM",
  "monthRatings",
  "pdfMapPath",
  "gpxTrackPath",
  "guideIds",
  "reviewVideos",
] as const satisfies readonly (keyof TrekForm)[];

const pick = (form: TrekForm) => Object.fromEntries(SHARED_KEYS.map((key) => [key, form[key]])) as Pick<TrekForm, (typeof SHARED_KEYS)[number]>;

/**
 * Another language's trek JSON (as a form, toTrekForm) saved onto the trek just added from the main language's
 * (`main`): its words, with the main language's shared values and the saved days' and prices' ids, so save_trek takes
 * it as a translation. Prices and the meal budget are the language's own only in its own currency (`hasOwnCurrency`).
 * The lists have the same length (readJsonEntries checked it).
 */
export const toTrekTranslationForm = (main: TrekForm, other: TrekForm, { dayIds, priceIds }: TrekListIds, hasOwnCurrency: boolean): TrekForm => ({
  ...other,
  ...pick(main),
  ...(!hasOwnCurrency && { mealBudgetMinUsd: main.mealBudgetMinUsd, mealBudgetMaxUsd: main.mealBudgetMaxUsd }),
  itinerary: other.itinerary.map((day, index) => {
    const mainDay = main.itinerary[index];
    return {
      ...day,
      id: dayIds[index] ?? "",
      topAltitude: mainDay.topAltitude,
      sleepAltitude: mainDay.sleepAltitude,
      meals: mainDay.meals,
      isHighPoint: mainDay.isHighPoint,
      photoId: mainDay.photoId,
      regionId: mainDay.regionId,
    };
  }),
  groupPrices: other.groupPrices.map((price, index) => {
    const mainPrice = main.groupPrices[index];
    return { ...price, id: priceIds[index] ?? "", isDefault: mainPrice.isDefault, priceUsd: hasOwnCurrency ? price.priceUsd : mainPrice.priceUsd };
  }),
});
