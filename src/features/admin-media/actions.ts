"use server";
// Guarda las imágenes generales del sitio (/admin/imagenes) en site_settings con actualización parcial:
// upsert solo de los slots de Media que tienen imagen y borrado solo de los que se quitaron. No toca Configuración ni el QR.
// Consume: permissions, db (siteSettings, auditLogs), image-slots, image-entries, lib/admin/notice. Usado por: MediaForm.tsx.

import { revalidatePath } from "next/cache";
import { inArray } from "drizzle-orm";
import { requirePermission } from "@/lib/auth/permissions";
import { getDb } from "@/lib/db";
import { formatPgError } from "@/lib/db/pg-errors";
import { auditLogs, siteSettings } from "@/lib/db/schema";
import { setAdminNotice } from "@/lib/admin/notice";
import { MEDIA_SLOT_KEYS } from "@/features/admin-settings/image-slots";
import { collectImageEntries } from "@/features/admin-settings/image-entries";

export type MediaSaveResult = { ok: true } | { ok: false; error: string };

export async function saveMediaImagesAction(_prev: MediaSaveResult | null, formData: FormData): Promise<MediaSaveResult> {
  const actor = await requirePermission("settings:manage");
  const images = collectImageEntries(formData, MEDIA_SLOT_KEYS);
  if (!images.ok) return images;
  const filled = images.entries.filter(([, value]) => value !== "");
  const cleared = images.entries.filter(([, value]) => value === "").map(([key]) => key);

  try {
    const db = getDb();
    for (const [key, value] of filled) {
      await db
        .insert(siteSettings)
        .values({ key, value, updatedBy: actor.user.id })
        .onConflictDoUpdate({ target: siteSettings.key, set: { value, updatedBy: actor.user.id, updatedAt: new Date() } });
    }
    if (cleared.length) await db.delete(siteSettings).where(inArray(siteSettings.key, cleared));
    await db.insert(auditLogs).values({
      id: crypto.randomUUID(), actorId: actor.user.id, action: "update", entity: "site_settings", entityId: "media",
      metadata: { saved: filled.map(([key]) => key), cleared },
    });
  } catch (error) {
    console.error("[saveMediaImagesAction]", error);
    return { ok: false, error: formatPgError(error, "No se pudieron guardar las imágenes.") };
  }

  revalidatePath("/", "layout");
  await setAdminNotice("updated", "Imágenes del sitio guardadas.");
  return { ok: true };
}
