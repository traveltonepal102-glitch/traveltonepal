"use server";

import { z } from "zod";

import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { getCurrentSite } from "@/features/sites/lib/currentSite";

import { photoUseLabel } from "../lib/photoUseLinks";
import { listPhotoUses } from "../services/photoLibraryRepository";

/** Where a photo is used, worded for the window's large preview ("Mardi Himal Trek · Day 3"). */
export const listPickerPhotoUses = async (photoId: string) => {
  await requireAdmin();
  const id = z.uuid().parse(photoId);
  const site = await getCurrentSite();
  if (!site) return [];
  const uses = await listPhotoUses(site.id, id);
  return uses.map(photoUseLabel);
};
