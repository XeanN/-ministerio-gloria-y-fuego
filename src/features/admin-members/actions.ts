// Server actions del directorio: crear/editar fichas y guardado rápido desde peticiones o actividades sin duplicar.
// Consume: db, schema (members, auditLogs), pg-errors.ts, permissions, queries.ts y types.ts.
// Usado por: MembersCRM.tsx y SaveToMembersButton.tsx.

"use server";

import { revalidatePath } from "next/cache";
import { and, eq, ne, sql, type SQL } from "drizzle-orm";
import { z } from "zod";
import { requirePermission } from "@/lib/auth/permissions";
import { getDb } from "@/lib/db";
import { formatPgError } from "@/lib/db/pg-errors";
import { auditLogs, members } from "@/lib/db/schema";
import { toMemberItem } from "./queries";
import {
  phoneKey,
  SPIRITUAL_STAGES,
  type MemberActionResult,
  type MemberFormInput,
  type QuickSaveResult,
  type SpiritualStage,
} from "./types";
import { setAdminNotice } from "@/lib/admin/notice";

const optionalText = (max: number) => z.string().trim().max(max).optional().default("");

const memberSchema = z.object({
  id: z.string().uuid().optional(),
  fullName: z.string().trim().min(2, "Escribe el nombre completo.").max(120),
  phone: optionalText(30).refine((v) => !v || /^[+\d\s()-]{6,30}$/.test(v), "Teléfono no válido."),
  email: optionalText(160).refine((v) => !v || z.string().email().safeParse(v).success, "Correo no válido."),
  district: optionalText(80),
  birthDate: optionalText(10).refine((v) => !v || isValidPastDate(v), "Fecha de nacimiento no válida."),
  spiritualStage: z.enum(SPIRITUAL_STAGES),
  baptized: z.boolean(),
  ministryGroup: z.string().trim().min(1).max(60),
  familyNotes: optionalText(1000),
  pastoralNotes: optionalText(3000),
});

const quickSchema = z.object({
  fullName: z.string().trim().min(2, "La persona no tiene un nombre registrado.").max(120),
  phone: optionalText(60),
  stage: z.enum(SPIRITUAL_STAGES),
  source: z.enum(["peticion", "actividad"]),
  sourceId: z.string().uuid(),
});

function isValidPastDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value) && date <= new Date() && date.getUTCFullYear() >= 1900;
}

/** Busca una ficha existente por los últimos 9 dígitos del teléfono o, sin teléfono, por nombre exacto. */
async function findDuplicate(fullName: string, phone: string, excludeId?: string) {
  const key = phoneKey(phone);
  const match: SQL = key
    ? sql`right(regexp_replace(coalesce(${members.phone}, ''), '[^0-9]', '', 'g'), 9) = ${key}`
    : sql`lower(trim(${members.fullName})) = ${fullName.trim().toLowerCase()}`;
  const [existing] = await getDb()
    .select({ id: members.id, fullName: members.fullName })
    .from(members)
    .where(excludeId ? and(match, ne(members.id, excludeId)) : match)
    .limit(1);
  return existing ?? null;
}

export async function saveMemberAction(input: MemberFormInput): Promise<MemberActionResult> {
  const actor = await requirePermission("members:manage");
  const parsed = memberSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Revisa los datos de la ficha." };

  const { id, ...data } = parsed.data;
  const values = {
    fullName: data.fullName,
    phone: data.phone || null,
    email: data.email || null,
    district: data.district || null,
    birthDate: data.birthDate || null,
    spiritualStage: data.spiritualStage,
    baptized: data.baptized,
    ministryGroup: data.ministryGroup,
    familyNotes: data.familyNotes || null,
    pastoralNotes: data.pastoralNotes || null,
  };
  const db = getDb();

  try {
    if (data.phone || !id) {
      const duplicate = await findDuplicate(data.fullName, data.phone, id);
      if (duplicate) return { ok: false, error: `Ya existe una ficha para ${duplicate.fullName} con esos datos.` };
    }

    const [row] = id
      ? await db.update(members).set({ ...values, updatedAt: new Date() }).where(eq(members.id, id)).returning()
      : await db.insert(members).values({ id: crypto.randomUUID(), ...values }).returning();
    if (!row) return { ok: false, error: "No encontramos esa ficha." };

    await db.insert(auditLogs).values({
      id: crypto.randomUUID(),
      actorId: actor.user.id,
      action: id ? "update_member" : "create_member",
      entity: "member",
      entityId: row.id,
      metadata: { spiritualStage: row.spiritualStage, ministryGroup: row.ministryGroup },
    });

    revalidatePath("/admin/miembros");
    await setAdminNotice("updated", "Miembro guardado correctamente.");
    return { ok: true, item: toMemberItem(row) };
  } catch (error) {
    console.error("[saveMemberAction]", error);
    return { ok: false, error: formatPgError(error, "No se pudo guardar la ficha.") };
  }
}

/** Registra en Miembros a una persona de una petición o actividad. Si ya existe, no crea otra ficha. */
export async function quickSaveMemberAction(input: {
  fullName: string;
  phone: string | null;
  stage: SpiritualStage;
  source: "peticion" | "actividad";
  sourceId: string;
}): Promise<QuickSaveResult> {
  const actor = await requirePermission("members:manage");
  const parsed = quickSchema.safeParse({ ...input, phone: input.phone ?? "" });
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Datos incompletos." };

  const { fullName, stage, source, sourceId } = parsed.data;
  // Solo se guarda como teléfono si parece uno (las peticiones pueden traer un correo).
  const phone = phoneKey(parsed.data.phone) && !parsed.data.phone.includes("@") ? parsed.data.phone : "";
  const email = parsed.data.phone.includes("@") && z.string().email().safeParse(parsed.data.phone).success ? parsed.data.phone : null;

  try {
    const duplicate = await findDuplicate(fullName, phone);
    if (duplicate) return { ok: true, created: false, fullName: duplicate.fullName };

    const db = getDb();
    const memberId = crypto.randomUUID();
    await db.insert(members).values({
      id: memberId, fullName, phone: phone || null, email, spiritualStage: stage,
      familyNotes: null, pastoralNotes: source === "peticion" ? "Registrado desde una petición de oración." : "Registrado desde una actividad.",
    });
    await db.insert(auditLogs).values({
      id: crypto.randomUUID(),
      actorId: actor.user.id,
      action: "quick_create_member",
      entity: "member",
      entityId: memberId,
      metadata: { source, sourceId },
    });

    revalidatePath("/admin/miembros");
    await setAdminNotice("created", `${fullName} agregado a miembros.`);
    return { ok: true, created: true, fullName };
  } catch (error) {
    console.error("[quickSaveMemberAction]", error);
    return { ok: false, error: formatPgError(error, "No se pudo guardar en Miembros.") };
  }
}
