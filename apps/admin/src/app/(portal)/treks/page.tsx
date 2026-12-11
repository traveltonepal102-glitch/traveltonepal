import { MAIN_SITE_ID } from "@ttn/config/sites";
import type { Metadata } from "next";

import { notFound } from "next/navigation";

import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { ADMIN_SECTIONS } from "@/features/shell/navigation";
import { getCurrentSite } from "@/features/sites/lib/currentSite";
import { translationStatuses } from "@/features/sites/lib/translationStatus";
import { listTrekTranslations } from "@/features/sites/services/translationsRepository";
import { copyTrek } from "@/features/treks/actions/copyTrek";
import { saveTrekListOrder } from "@/features/treks/actions/saveTrekListOrder";
import { TreksOverview } from "@/features/treks/components/list/TreksOverview";
import { toTrekListItem } from "@/features/treks/lib/trekListItem";
import { TREK_USUAL_ORDER, toTrekOrderItems } from "@/features/treks/lib/trekListOrder";
import { listRegionOptions, listSimilarTrekOptions, listTreks } from "@/features/treks/services/treksRepository";

export const metadata: Metadata = { title: ADMIN_SECTIONS.treks.label };

/** Treks list of the website "Working on" shows (design: Admin-treks.dc.html); a region website can also copy one from Travel To Nepal. */
const TreksPage = async () => {
  await requireAdmin();
  const site = await getCurrentSite();
  if (!site) notFound();
  const [treks, regions, copyOptions] = await Promise.all([listTreks(site.id), listRegionOptions(), site.kind === "region" ? listSimilarTrekOptions(MAIN_SITE_ID, null) : null]);
  // A website with several languages shows each trek's state in the other ones (2026-11-29).
  const translations = site.extraLanguages.length > 0 ? await listTrekTranslations(treks.map((trek) => trek.id)) : null;
  const items = treks.map((trek) => ({ ...toTrekListItem(trek), languages: translations ? translationStatuses(site, translations.get(trek.id) ?? []) : undefined }));
  const copy = copyOptions && { options: copyOptions, regionId: site.regionId, action: copyTrek.bind(null, site.id) };
  const orderItems = toTrekOrderItems(treks, site.homeTrekId);
  const order = orderItems.length > 0 && {
    kicker: "Treks",
    noun: "trek",
    usualOrder: TREK_USUAL_ORDER,
    note: site.homeTrekId ? "The main trek (the home page) always comes first, so it isn't listed here." : "The header menu still shows only the popular treks.",
    items: orderItems,
    action: saveTrekListOrder.bind(null, site.id),
  };

  return <TreksOverview siteName={site.name} treks={items} regions={regions} copy={copy} order={order || null} />;
};

export default TreksPage;
