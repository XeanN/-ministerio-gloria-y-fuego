// Server action para guardar la configuración del sitio en site_settings (vacío = usar site.ts) con auditoría.
// Guarda solo sus claves (datos, transmisión y QR de Colabora): no toca las imágenes de /admin/imagenes.
// Consume: db, schema (siteSettings, auditLogs), permissions, fields.ts, image-slots.ts e image-entries.ts.
// Usado por: SettingsForm.tsx.

"use server";

import { revalidatePath } from "next/cache";
import { inArray } from "drizzle-orm";
import { requirePermission } from "@/lib/auth/permissions";
import { getDb } from "@/lib/db";
import { formatPgError } from "@/lib/db/pg-errors";
import { auditLogs, siteSettings } from "@/lib/db/schema";
import { SETTING_FIELDS, type SettingKey } from "./fields";
import { settingsSchema } from "./settings-schema";
import { SETTINGS_SLOT_KEYS } from "./image-slots";
import { collectImageEntries } from "./image-entries";
import { setAdminNotice } from "@/lib/admin/notice";
import { normalizeYouTubeLive } from "@/lib/media/live-sources";

type SaveResult = { ok: true } | { ok: false; error: string };

export async function saveSiteSettingsAction(_prev: SaveResult | null, formData: FormData): Promise<SaveResult> {
  const actor = await requirePermission("settings:manage");
  // Casillas (toggle): marcada = activado (vacío); desmarcada = "off".
  const raw = Object.fromEntries(
    SETTING_FIELDS.map((f) => [f.key, f.kind === "toggle" ? (formData.get(f.key) ? "" : "off") : String(formData.get(f.key) ?? "").trim()]),
  );
  const parsed = settingsSchema.safeParse(raw);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const field = SETTING_FIELDS.find((f) => f.key === issue?.path[0]);
    return { ok: false, error: `${field?.label ?? "Un campo"}: ${issue?.message ?? "valor no válido"}` };
  }

  // Solo las imágenes de este formulario (QR de Colabora); las de Media no se tocan.
  const images = collectImageEntries(formData, SETTINGS_SLOT_KEYS);
  if (!images.ok) return images;
  const imageEntries = images.entries;

  // YouTube: se guarda solo el Channel ID cuando se puede extraer de la URL pegada.
  const settings = { ...parsed.data, youtubeLive: normalizeYouTubeLive(parsed.data.youtubeLive) ?? "" };
  const entries: [string, string][] = [...(Object.entries(settings) as [SettingKey, string][]), ...imageEntries];
  const filled = entries.filter(([, value]) => value !== "");
  const cleared = entries.filter(([, value]) => value === "").map(([key]) => key);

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
      id: crypto.randomUUID(),
      actorId: actor.user.id,
      action: "update",
      entity: "site_settings",
      entityId: "public",
      metadata: { saved: filled.map(([key]) => key), cleared },
    });
  } catch (error) {
    console.error("[saveSiteSettingsAction]", error);
    return { ok: false, error: formatPgError(error, "No se pudo guardar la configuración.") };
  }

  for (const path of ["/", "/en-vivo", "/predicas", "/recursos", "/colabora", "/nosotros", "/comunidad", "/admin/configuracion"]) revalidatePath(path);
  await setAdminNotice("updated", "Configuración del sitio guardada.");
  return { ok: true };
}
