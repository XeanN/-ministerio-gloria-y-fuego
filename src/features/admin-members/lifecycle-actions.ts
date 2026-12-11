// Server actions del ciclo de vida de una ficha: desactivar/reactivar (equipo) y eliminar definitivamente (solo admin).
// Consume: db, schema (members, auditLogs), pg-errors.ts, permissions y types.ts. Usado por: MembersCRM.tsx.

"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { requirePermission } from "@/lib/auth/permissions";
import { getDb } from "@/lib/db";
import { formatPgError } from "@/lib/db/pg-errors";
import { auditLogs, members } from "@/lib/db/schema";
import type { SimpleActionResult } from "./types";
import { setAdminNotice } from "@/lib/admin/notice";

const idSchema = z.string().uuid();

export async function setMemberActiveAction(id: string, active: boolean): Promise<SimpleActionResult> {
  const actor = await requirePermission("members:manage");
  const parsedId = idSchema.safeParse(id);
  if (!parsedId.success || typeof active !== "boolean") return { ok: false, error: "Solicitud inválida." };

  try {
    const db = getDb();
    const [row] = await db
      .update(members)
      .set({ active, updatedAt: new Date() })
      .where(eq(members.id, parsedId.data))
      .returning({ id: members.id });
    if (!row) return { ok: false, error: "La ficha ya no existe." };
    await db.insert(auditLogs).values({
      id: crypto.randomUUID(),
      actorId: actor.user.id,
      action: active ? "reactivate_member" : "deactivate_member",
      entity: "member",
      entityId: row.id,
    });
    revalidatePath("/admin/miembros");
    await setAdminNotice("updated", active ? "Miembro reactivado." : "Miembro marcado como inactivo.");
    return { ok: true };
  } catch (error) {
    console.error("[setMemberActiveAction]", error);
    return { ok: false, error: formatPgError(error, "No se pudo cambiar el estado de la ficha.") };
  }
}

export async function deleteMemberAction(id: string): Promise<SimpleActionResult> {
  const actor = await requirePermission("members:manage");
  if (actor.role !== "admin") return { ok: false, error: "Solo un administrador puede eliminar fichas." };
  const parsedId = idSchema.safeParse(id);
  if (!parsedId.success) return { ok: false, error: "Solicitud inválida." };

  try {
    const db = getDb();
    const [row] = await db
      .delete(members)
      .where(eq(members.id, parsedId.data))
      .returning({ id: members.id, spiritualStage: members.spiritualStage });
    if (!row) return { ok: false, error: "La ficha ya no existe." };
    // No se guardan datos personales en la auditoría: solo el id y la etapa.
    await db.insert(auditLogs).values({
      id: crypto.randomUUID(),
      actorId: actor.user.id,
      action: "delete_member",
      entity: "member",
      entityId: row.id,
      metadata: { spiritualStage: row.spiritualStage },
    });
    revalidatePath("/admin/miembros");
    await setAdminNotice("deleted", "Miembro eliminado.");
    return { ok: true };
  } catch (error) {
    console.error("[deleteMemberAction]", error);
    return { ok: false, error: formatPgError(error, "No se pudo eliminar la ficha.") };
  }
}
