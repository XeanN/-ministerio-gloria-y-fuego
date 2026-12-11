// Server actions del ciclo de vida de una petición: archivar/restaurar (equipo de oración) y eliminar (solo admin).
// Consume: db, schema (prayerRequests, auditLogs), pg-errors.ts y permissions. Usado por: PrayerLifecycleButtons.tsx.

"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { requirePermission } from "@/lib/auth/permissions";
import { getDb } from "@/lib/db";
import { formatPgError } from "@/lib/db/pg-errors";
import { auditLogs, prayerRequests } from "@/lib/db/schema";
import { setAdminNotice } from "@/lib/admin/notice";

type Result = { ok: true } | { ok: false; error: string };

const idSchema = z.string().uuid();

export async function setPrayerArchivedAction(id: string, archived: boolean): Promise<Result> {
  const actor = await requirePermission("prayer:manage");
  const parsedId = idSchema.safeParse(id);
  if (!parsedId.success || typeof archived !== "boolean") return { ok: false, error: "Solicitud inválida." };

  try {
    const db = getDb();
    const [row] = await db
      .update(prayerRequests)
      .set({ archivedAt: archived ? new Date() : null, updatedAt: new Date() })
      .where(eq(prayerRequests.id, parsedId.data))
      .returning({ id: prayerRequests.id });
    if (!row) return { ok: false, error: "La petición ya no existe." };
    await db.insert(auditLogs).values({
      id: crypto.randomUUID(),
      actorId: actor.user.id,
      action: archived ? "archive" : "unarchive",
      entity: "prayer_request",
      entityId: row.id,
    });
    revalidatePath("/admin/peticiones");
    await setAdminNotice("updated", archived ? "Petición archivada." : "Petición restaurada.");
    return { ok: true };
  } catch (error) {
    console.error("[setPrayerArchivedAction]", error);
    return { ok: false, error: formatPgError(error, "No se pudo archivar la petición.") };
  }
}

export async function deletePrayerAction(id: string): Promise<Result> {
  const actor = await requirePermission("prayer:manage");
  if (actor.role !== "admin") return { ok: false, error: "Solo un administrador puede eliminar peticiones." };
  const parsedId = idSchema.safeParse(id);
  if (!parsedId.success) return { ok: false, error: "Solicitud inválida." };

  try {
    const db = getDb();
    // Las asignaciones y notas se eliminan en cascada. La auditoría no guarda el contenido de la petición.
    const [row] = await db.delete(prayerRequests).where(eq(prayerRequests.id, parsedId.data)).returning({ id: prayerRequests.id });
    if (!row) return { ok: false, error: "La petición ya no existe." };
    await db.insert(auditLogs).values({
      id: crypto.randomUUID(),
      actorId: actor.user.id,
      action: "delete",
      entity: "prayer_request",
      entityId: row.id,
    });
    revalidatePath("/admin/peticiones");
    await setAdminNotice("deleted", "Petición eliminada.");
    return { ok: true };
  } catch (error) {
    console.error("[deletePrayerAction]", error);
    return { ok: false, error: formatPgError(error, "No se pudo eliminar la petición.") };
  }
}
