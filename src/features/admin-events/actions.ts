// Server actions para registrar, confirmar asistencia y quitar participantes/servidores.
// Consume: db, schema (eventParticipants, auditLogs), pg-errors.ts, permissions y types.ts.

"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { requirePermission } from "@/lib/auth/permissions";
import { getDb } from "@/lib/db";
import { formatPgError } from "@/lib/db/pg-errors";
import { auditLogs, eventParticipants, events } from "@/lib/db/schema";
import type { EventParticipantItem, ParticipantRoleType } from "./types";
import { setAdminNotice } from "@/lib/admin/notice";

const addSchema = z.object({
  eventId: z.string().uuid(),
  name: z.string().trim().min(2, "Escribe el nombre completo.").max(120),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  roleType: z.enum(["asistente", "primera_visita", "servidor"]),
  serviceArea: z.string().trim().max(60).optional().or(z.literal("")),
  confirmed: z.boolean().default(false),
  notes: z.string().trim().max(300).optional().or(z.literal("")),
});

export type AddParticipantResult =
  | { ok: true; item: EventParticipantItem }
  | { ok: false; error: string };

export type SimpleActionResult = { ok: true } | { ok: false; error: string };

export async function addEventParticipantAction(input: {
  eventId: string;
  name: string;
  phone?: string;
  roleType: ParticipantRoleType;
  serviceArea?: string;
  confirmed?: boolean;
  notes?: string;
}): Promise<AddParticipantResult> {
  const actor = await requirePermission("content:manage");
  const parsed = addSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Revisa el nombre y el tipo de registro." };
  }

  const data = parsed.data;
  const db = getDb();

  try {
    const [ev] = await db.select({ id: events.id }).from(events).where(eq(events.id, data.eventId)).limit(1);
    if (!ev) {
      return { ok: false, error: "No encontramos la actividad indicada." };
    }

    const id = crypto.randomUUID();
    const createdAt = new Date();
    const serviceArea = data.roleType === "servidor" ? data.serviceArea || "General" : data.serviceArea || null;

    await db.insert(eventParticipants).values({
      id,
      eventId: data.eventId,
      name: data.name,
      phone: data.phone || null,
      roleType: data.roleType,
      serviceArea,
      confirmed: data.confirmed,
      notes: data.notes || null,
      createdBy: actor.user.id,
      createdAt,
      updatedAt: createdAt,
    });

    await db.insert(auditLogs).values({
      id: crypto.randomUUID(),
      actorId: actor.user.id,
      action: "create_participant",
      entity: "event_participant",
      entityId: id,
      metadata: { eventId: data.eventId, roleType: data.roleType },
    });

    revalidatePath("/admin/actividades");

    await setAdminNotice("created", "Participante registrado en la actividad.");
    return {
      ok: true,
      item: {
        id,
        eventId: data.eventId,
        name: data.name,
        phone: data.phone || null,
        roleType: data.roleType,
        serviceArea,
        confirmed: data.confirmed,
        notes: data.notes || null,
        createdAt: createdAt.toISOString(),
      },
    };
  } catch (error) {
    console.error("[addEventParticipantAction]", error);
    return { ok: false, error: formatPgError(error, "No se pudo registrar al participante.") };
  }
}

export async function toggleEventParticipantConfirmedAction(input: {
  id: string;
  confirmed: boolean;
}): Promise<SimpleActionResult> {
  const actor = await requirePermission("content:manage");
  const idParsed = z.string().uuid().safeParse(input.id);
  if (!idParsed.success) return { ok: false, error: "Registro no válido." };

  const db = getDb();
  try {
    await db
      .update(eventParticipants)
      .set({ confirmed: input.confirmed, updatedAt: new Date() })
      .where(eq(eventParticipants.id, idParsed.data));

    await db.insert(auditLogs).values({
      id: crypto.randomUUID(),
      actorId: actor.user.id,
      action: input.confirmed ? "confirm_attendance" : "unconfirm_attendance",
      entity: "event_participant",
      entityId: idParsed.data,
    });

    revalidatePath("/admin/actividades");
    await setAdminNotice("updated", "Confirmación del participante actualizada.");
    return { ok: true };
  } catch (error) {
    console.error("[toggleEventParticipantConfirmedAction]", error);
    return { ok: false, error: formatPgError(error, "No se pudo actualizar la confirmación.") };
  }
}

export async function removeEventParticipantAction(id: string): Promise<SimpleActionResult> {
  const actor = await requirePermission("content:manage");
  const idParsed = z.string().uuid().safeParse(id);
  if (!idParsed.success) return { ok: false, error: "Registro no válido." };

  const db = getDb();
  try {
    await db.delete(eventParticipants).where(eq(eventParticipants.id, idParsed.data));

    await db.insert(auditLogs).values({
      id: crypto.randomUUID(),
      actorId: actor.user.id,
      action: "remove_participant",
      entity: "event_participant",
      entityId: idParsed.data,
    });

    revalidatePath("/admin/actividades");
    await setAdminNotice("deleted", "Participante quitado de la actividad.");
    return { ok: true };
  } catch (error) {
    console.error("[removeEventParticipantAction]", error);
    return { ok: false, error: formatPgError(error, "No se pudo quitar el registro.") };
  }
}
