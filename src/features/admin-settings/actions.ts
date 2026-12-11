// Server action para guardar la configuración del sitio en site_settings (vacío = usar site.ts) con auditoría.
// Consume: db, schema (siteSettings, auditLogs), permissions y fields.ts. Usado por: SettingsForm.tsx.

"use server";

import { revalidatePath } from "next/cache";
import { inArray } from "drizzle-orm";
import { requirePermission } from "@/lib/auth/permissions";
import { getDb } from "@/lib/db";
import { formatPgError } from "@/lib/db/pg-errors";
import { auditLogs, siteSettings } from "@/lib/db/schema";
import { SETTING_FIELDS, type SettingKey } from "./fields";
import { settingsSchema } from "./settings-schema";

type SaveResult = { ok: true } | { ok: false; error: string };

export async function saveSiteSettingsAction(_prev: SaveResult | null, formData: FormData): Promise<SaveResult> {
  const actor = await requirePermission("settings:manage");
  const raw = Object.fromEntries(SETTING_FIELDS.map((f) => [f.key, String(formData.get(f.key) ?? "").trim()]));
  const parsed = settingsSchema.safeParse(raw);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const field = SETTING_FIELDS.find((f) => f.key === issue?.path[0]);
    return { ok: false, error: `${field?.label ?? "Un campo"}: ${issue?.message ?? "valor no válido"}` };
  }

  const entries = Object.entries(parsed.data) as [SettingKey, string][];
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

  for (const path of ["/", "/en-vivo", "/predicas", "/colabora", "/admin/configuracion"]) revalidatePath(path);
  return { ok: true };
}
