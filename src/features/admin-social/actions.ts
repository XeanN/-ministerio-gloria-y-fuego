"use server";
// Guarda los enlaces de redes sociales en site_settings (solo administración). Un campo vacío se guarda vacío y oculta esa red.
// Consume: permissions, db (siteSettings, auditLogs), networks.ts, lib/admin/notice. Usado por: SocialLinksForm.tsx.

import { revalidatePath } from "next/cache";
import { requirePermission } from "@/lib/auth/permissions";
import { getDb } from "@/lib/db";
import { auditLogs, siteSettings } from "@/lib/db/schema";
import { setAdminNotice } from "@/lib/admin/notice";
import { formatPgError } from "@/lib/db/pg-errors";
import { normalizeSocialUrl, SOCIAL_NETWORKS } from "./networks";

export type SocialSaveResult = { ok: true } | { ok: false; error: string };

export async function saveSocialLinksAction(_prev: SocialSaveResult | null, formData: FormData): Promise<SocialSaveResult> {
  const actor = await requirePermission("settings:manage");
  const entries: [string, string][] = [];
  for (const network of SOCIAL_NETWORKS) {
    const value = normalizeSocialUrl(network, String(formData.get(network.key) ?? ""));
    if (value === null) return { ok: false, error: `${network.label}: usa un enlace válido (http:// o https://) de ${network.hosts[0]}.` };
    entries.push([network.key, value]);
  }

  try {
    const db = getDb();
    for (const [key, value] of entries) {
      await db
        .insert(siteSettings)
        .values({ key, value, updatedBy: actor.user.id })
        .onConflictDoUpdate({ target: siteSettings.key, set: { value, updatedBy: actor.user.id, updatedAt: new Date() } });
    }
    await db.insert(auditLogs).values({
      id: crypto.randomUUID(), actorId: actor.user.id, action: "update", entity: "site_settings", entityId: "social",
      metadata: { visible: entries.filter(([, v]) => v).map(([k]) => k), hidden: entries.filter(([, v]) => !v).map(([k]) => k) },
    });
  } catch (error) {
    console.error("[saveSocialLinksAction]", error);
    return { ok: false, error: formatPgError(error, "No se pudieron guardar las redes sociales.") };
  }

  revalidatePath("/", "layout");
  await setAdminNotice("updated", "Redes sociales actualizadas.");
  return { ok: true };
}
