// Server actions para actualizar estado, asignar responsables (prayerAssignments) y registrar notas pastorales.
// Consume: db, schema, pg-errors.ts, permissions. Usado por: PrayerCard.tsx.

"use server";

import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { requirePermission } from "@/lib/auth/permissions";
import { getDb } from "@/lib/db";
import { formatPgError } from "@/lib/db/pg-errors";
import { auditLogs, prayerAssignments, prayerNotes, prayerRequests, user } from "@/lib/db/schema";
import { setAdminNotice } from "@/lib/admin/notice";

const statusEnum = z.enum(["new", "assigned", "in_progress", "closed"]);

const updateSchema = z.object({
  id: z.string().uuid(),
  status: statusEnum,
  assignedTo: z.string().trim().optional(),
});

const noteSchema = z.object({
  requestId: z.string().uuid(),
  note: z.string().trim().min(2, "Escribe una nota breve de al menos 2 caracteres.").max(1500),
});

const assignmentToggleSchema = z.object({
  requestId: z.string().uuid(),
  userId: z.string().trim().min(1).max(120),
});

export type ActionResult = { ok: true } | { ok: false; error: string };

export async function savePrayerTrackingAction(input: {
  id: string;
  status: string;
  assignedTo: string;
}): Promise<ActionResult> {
  const actor = await requirePermission("prayer:manage");
  const parsed = updateSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Datos de actualización inválidos." };
  }

  const { id, status, assignedTo } = parsed.data;
  const db = getDb();
  const selectedUserId = assignedTo && assignedTo.length > 0 ? assignedTo : null;

  try {
    const [existingReq] = await db
      .select({ id: prayerRequests.id })
      .from(prayerRequests)
      .where(eq(prayerRequests.id, id))
      .limit(1);

    if (!existingReq) {
      return { ok: false, error: "No encontramos esa petición de oración." };
    }

    if (selectedUserId) {
      const [teamMember] = await db
        .select({ id: user.id, role: user.role })
        .from(user)
        .where(eq(user.id, selectedUserId))
        .limit(1);

      if (!teamMember || (teamMember.role !== "intercessor" && teamMember.role !== "admin")) {
        return { ok: false, error: "La persona elegida no tiene rol de intercesión o administración." };
      }

      await db
        .insert(prayerAssignments)
        .values({ requestId: id, userId: selectedUserId })
        .onConflictDoNothing({ target: [prayerAssignments.requestId, prayerAssignments.userId] });
    }

    const nextStatus = selectedUserId && status === "new" ? "assigned" : status;

    await db
      .update(prayerRequests)
      .set({
        status: nextStatus,
        assignedTo: selectedUserId,
        updatedAt: new Date(),
      })
      .where(eq(prayerRequests.id, id));

    await db.insert(auditLogs).values({
      id: crypto.randomUUID(),
      actorId: actor.user.id,
      action: "update_status",
      entity: "prayer_request",
      entityId: id,
      metadata: { status: nextStatus, assignedTo: selectedUserId },
    });

    revalidatePath("/admin/peticiones");
    revalidatePath("/admin/dashboard");
    await setAdminNotice("updated", "Seguimiento de la petición guardado.");
    return { ok: true };
  } catch (error) {
    console.error("[savePrayerTrackingAction]", error);
    return { ok: false, error: formatPgError(error, "No se pudo actualizar el seguimiento de la petición.") };
  }
}

export async function removePrayerAssignmentAction(input: {
  requestId: string;
  userId: string;
}): Promise<ActionResult> {
  const actor = await requirePermission("prayer:manage");
  const parsed = assignmentToggleSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Solicitud inválida para quitar asignación." };
  }

  const db = getDb();
  const { requestId, userId } = parsed.data;

  try {
    await db
      .delete(prayerAssignments)
      .where(and(eq(prayerAssignments.requestId, requestId), eq(prayerAssignments.userId, userId)));

    const [current] = await db
      .select({ assignedTo: prayerRequests.assignedTo })
      .from(prayerRequests)
      .where(eq(prayerRequests.id, requestId))
      .limit(1);

    if (current?.assignedTo === userId) {
      const [fallback] = await db
        .select({ userId: prayerAssignments.userId })
        .from(prayerAssignments)
        .where(eq(prayerAssignments.requestId, requestId))
        .limit(1);

      await db
        .update(prayerRequests)
        .set({ assignedTo: fallback?.userId ?? null, updatedAt: new Date() })
        .where(eq(prayerRequests.id, requestId));
    }

    await db.insert(auditLogs).values({
      id: crypto.randomUUID(),
      actorId: actor.user.id,
      action: "remove_assignment",
      entity: "prayer_assignment",
      entityId: requestId,
      metadata: { userId },
    });

    revalidatePath("/admin/peticiones");
    await setAdminNotice("deleted", "Asignación quitada.");
    return { ok: true };
  } catch (error) {
    console.error("[removePrayerAssignmentAction]", error);
    return { ok: false, error: formatPgError(error, "No se pudo quitar la asignación.") };
  }
}

export async function addPrayerNoteAction(input: {
  requestId: string;
  note: string;
}): Promise<ActionResult> {
  const actor = await requirePermission("prayer:manage");
  const parsed = noteSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Escribe una nota válida de entre 2 y 1500 caracteres." };
  }

  const db = getDb();
  const { requestId, note } = parsed.data;

  try {
    const [existingReq] = await db
      .select({ id: prayerRequests.id })
      .from(prayerRequests)
      .where(eq(prayerRequests.id, requestId))
      .limit(1);

    if (!existingReq) {
      return { ok: false, error: "La petición ya no existe." };
    }

    const noteId = crypto.randomUUID();

    await db.insert(prayerNotes).values({
      id: noteId,
      requestId,
      authorId: actor.user.id,
      note,
    });

    await db
      .update(prayerRequests)
      .set({ updatedAt: new Date() })
      .where(eq(prayerRequests.id, requestId));

    await db.insert(auditLogs).values({
      id: crypto.randomUUID(),
      actorId: actor.user.id,
      action: "create_note",
      entity: "prayer_note",
      entityId: noteId,
      metadata: { requestId },
    });

    revalidatePath("/admin/peticiones");
    await setAdminNotice("created", "Nota agregada a la petición.");
    return { ok: true };
  } catch (error) {
    console.error("[addPrayerNoteAction]", error);
    return { ok: false, error: formatPgError(error, "No se pudo guardar la nota pastoral.") };
  }
}
