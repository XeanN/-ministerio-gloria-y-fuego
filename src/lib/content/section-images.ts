// Imágenes de las secciones públicas: las subidas a R2 desde /admin/configuracion o, si no hay, las de /public/images.
// Consume: db, schema (siteSettings), r2-public-url y admin-settings/image-slots.ts.
// Usado por: Hero, inicio, /nosotros, /comunidad, /en-vivo, /predicas y /admin/configuracion.

import { cache } from "react";
import { inArray } from "drizzle-orm";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { siteSettings } from "@/lib/db/schema";
import { isR2PublicUrl } from "@/lib/media/r2-public-url";
import { fallbackSectionImages, IMAGE_SLOT_KEYS, imageSettingKey, type SectionImages } from "@/features/admin-settings/image-slots";

/** Solo las imágenes guardadas (vacío = sin imagen propia). */
export async function getStoredSectionImages(): Promise<Partial<SectionImages>> {
  if (!isDatabaseConfigured()) return {};
  try {
    const rows = await getDb()
      .select()
      .from(siteSettings)
      .where(inArray(siteSettings.key, IMAGE_SLOT_KEYS.map(imageSettingKey)));
    const stored: Partial<SectionImages> = {};
    for (const slot of IMAGE_SLOT_KEYS) {
      const value = rows.find((row) => row.key === imageSettingKey(slot))?.value;
      // Solo se aceptan URLs del bucket público del ministerio.
      if (typeof value === "string" && isR2PublicUrl(value)) stored[slot] = value;
    }
    return stored;
  } catch (error) {
    console.error("[getStoredSectionImages]", error);
    return {};
  }
}

// cache(): varias secciones de una misma página comparten una sola consulta.
export const getSectionImages = cache(async (): Promise<SectionImages> => {
  return { ...fallbackSectionImages(), ...(await getStoredSectionImages()) };
});
