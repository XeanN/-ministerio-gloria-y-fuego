// Server actions de operaciones administrativas (finanzas, usuarios, configuración, juegos y testimonios).
// Consume: db, schema, schemas.ts, slug-and-errors.ts, pg-errors.ts, permissions.ts.

"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { eq, sql } from "drizzle-orm";
import { z } from "zod";
import { requirePermission } from "@/lib/auth/permissions";
import { getDb } from "@/lib/db";
import { formatPgError } from "@/lib/db/pg-errors";
import {
  auditLogs,
  donations,
  gameQuestions,
  games,
  prayerAssignments,
  prayerRequests,
  siteSettings,
  testimonials,
  user,
} from "@/lib/db/schema";
import {
  donationSchema,
  gameSchema,
  parseAmountCents,
  parseLimaDatetime,
  prayerStatusSchema,
  publicSettingSchema,
  questionSchema,
  staffSchema,
  testimonySchema,
  updateUserSchema,
} from "./schemas";
import { resolveUniqueSlug } from "./slug-and-errors";

function throwPg(context: string, fallback: string, error: unknown): never {
  console.error(`[${context}]`, error);
  throw new Error(formatPgError(error, fallback));
}

export async function recordDonation(formData: FormData) {
  const actor = await requirePermission("finance:manage");
  const parsed = donationSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) throw new Error("Revisa el monto y la fecha del aporte.");
  const amountCents = parseAmountCents(parsed.data.amount);
  const receivedAt = parseLimaDatetime(parsed.data.receivedAt);
  if (!amountCents || !receivedAt) throw new Error("Indica una fecha válida y un monto positivo en soles.");

  const rowId = crypto.randomUUID();
  try {
    await getDb().insert(donations).values({
      id: rowId, amount: amountCents, receivedAt, method: parsed.data.method || null,
      reference: parsed.data.reference || null, createdBy: actor.user.id,
    });
    await getDb().insert(auditLogs).values({ id: crypto.randomUUID(), actorId: actor.user.id, action: "create", entity: "donation", entityId: rowId });
  } catch (error) {
    throwPg("recordDonation", "No se pudo registrar la colaboración", error);
  }
  revalidatePath("/admin/colaboraciones");
}

export async function updatePrayerStatus(formData: FormData) {
  const actor = await requirePermission("prayer:manage");
  const requestId = z.string().uuid().safeParse(formData.get("id"));
  const status = prayerStatusSchema.safeParse(formData.get("status"));
  const assignedToRaw = formData.get("assignedTo");
  const assignedTo = assignedToRaw ? z.string().trim().min(1).safeParse(assignedToRaw) : null;
  if (!requestId.success || !status.success || (assignedTo && !assignedTo.success)) throw new Error("Solicitud de actualización inválida.");

  const db = getDb();
  const selectedUserId = assignedTo?.success ? assignedTo.data : null;
  try {
    if (selectedUserId) {
      const [teamMember] = await db.select({ id: user.id, role: user.role }).from(user).where(eq(user.id, selectedUserId)).limit(1);
      if (!teamMember || (teamMember.role !== "intercessor" && teamMember.role !== "admin")) throw new Error("La persona elegida no tiene el rol de oración.");
      await db.insert(prayerAssignments).values({ requestId: requestId.data, userId: selectedUserId }).onConflictDoNothing({ target: [prayerAssignments.requestId, prayerAssignments.userId] });
    }
    await db.update(prayerRequests).set({ status: selectedUserId ? "assigned" : status.data, assignedTo: selectedUserId, updatedAt: new Date() }).where(eq(prayerRequests.id, requestId.data));
    await db.insert(auditLogs).values({ id: crypto.randomUUID(), actorId: actor.user.id, action: "update_status", entity: "prayer_request", entityId: requestId.data });
  } catch (error) {
    throwPg("updatePrayerStatus", "No se pudo actualizar la petición", error);
  }
  revalidatePath("/admin/peticiones");
}

export async function createStaffAccount(formData: FormData) {
  await requirePermission("users:manage");
  const parsed = staffSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) throw new Error("Verifica los datos: la contraseña inicial requiere al menos 12 caracteres.");
  try {
    const auth = (await import("@/lib/auth")).getAuth();
    await auth.api.createUser({
      body: { email: parsed.data.email, name: parsed.data.name, password: parsed.data.password, role: parsed.data.role },
      headers: await headers(),
    });
  } catch (error) {
    throwPg("createStaffAccount", "No se pudo crear la cuenta (verifica que el correo no exista)", error);
  }
  revalidatePath("/admin/usuarios");
}

export async function updateUser(formData: FormData) {
  const actor = await requirePermission("users:manage");
  const parsed = updateUserSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) throw new Error("Verifica los datos enviados.");
  const { id, name, role, banned } = parsed.data;
  if (id === actor.user.id) throw new Error("No puedes modificar tu propia cuenta desde aquí.");
  try {
    await getDb().update(user).set({ name, role, banned: banned === "on", updatedAt: new Date() }).where(eq(user.id, id));
    await getDb().insert(auditLogs).values({ id: crypto.randomUUID(), actorId: actor.user.id, action: "update_user", entity: "user", entityId: id });
  } catch (error) {
    throwPg("updateUser", "No se pudo actualizar el usuario", error);
  }
  revalidatePath("/admin/usuarios");
}

export async function savePublicSettings(formData: FormData) {
  const actor = await requirePermission("settings:manage");
  const parsed = publicSettingSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) throw new Error("El enlace debe ser una URL de Facebook válida.");
  try {
    const value = parsed.data.facebookUrl;
    await getDb().insert(siteSettings).values({ key: "facebookUrl", value, updatedBy: actor.user.id }).onConflictDoUpdate({ target: siteSettings.key, set: { value, updatedBy: actor.user.id, updatedAt: new Date() } });
    await getDb().insert(auditLogs).values({ id: crypto.randomUUID(), actorId: actor.user.id, action: "update", entity: "site_settings", entityId: "facebookUrl" });
  } catch (error) {
    throwPg("savePublicSettings", "No se pudo guardar la configuración", error);
  }
  revalidatePath("/en-vivo");
  revalidatePath("/");
}

export async function createGame(formData: FormData) {
  const actor = await requirePermission("content:manage");
  const parsed = gameSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) throw new Error("Revisa el título, slug y estado del juego.");
  const id = crypto.randomUUID();
  try {
    const uniqueSlug = await resolveUniqueSlug("games", parsed.data.slug);
    await getDb().insert(games).values({ id, title: parsed.data.title, slug: uniqueSlug, description: parsed.data.description || null, gameType: "trivia", status: parsed.data.status });
    await getDb().insert(auditLogs).values({ id: crypto.randomUUID(), actorId: actor.user.id, action: "create", entity: "game", entityId: id });
  } catch (error) {
    throwPg("createGame", "No se pudo crear el juego", error);
  }
  revalidatePath("/juegos");
  revalidatePath("/admin/juegos");
}

export async function updateGameStatus(formData: FormData) {
  const actor = await requirePermission("content:manage");
  const id = z.string().uuid().safeParse(formData.get("id"));
  const status = z.enum(["draft", "published"]).safeParse(formData.get("status"));
  if (!id.success || !status.success) throw new Error("Actualización inválida.");
  try {
    await getDb().update(games).set({ status: status.data, updatedAt: new Date() }).where(eq(games.id, id.data));
    await getDb().insert(auditLogs).values({ id: crypto.randomUUID(), actorId: actor.user.id, action: `status_${status.data}`, entity: "game", entityId: id.data });
  } catch (error) {
    throwPg("updateGameStatus", "No se pudo actualizar el estado del juego", error);
  }
  revalidatePath("/juegos");
  revalidatePath("/admin/juegos");
}

export async function addGameQuestion(formData: FormData) {
  const actor = await requirePermission("content:manage");
  const parsed = questionSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) throw new Error("Agrega la pregunta, al menos dos opciones y la respuesta correcta.");
  const question = parsed.data;
  if (question.optionD && !question.optionC) throw new Error("Agrega primero la opción C antes de la D.");
  const options = [question.optionA, question.optionB, question.optionC, question.optionD].filter((o): o is string => Boolean(o));
  if (question.answerIndex >= options.length) throw new Error("La respuesta elegida debe corresponder a una opción escrita.");

  const db = getDb();
  const id = crypto.randomUUID();
  try {
    const [game] = await db.select({ id: games.id }).from(games).where(eq(games.id, question.gameId)).limit(1);
    if (!game) throw new Error("No encontramos el juego indicado.");
    const [maxOrder] = await db.select({ value: sql<number>`coalesce(max(${gameQuestions.sortOrder}), -1)` }).from(gameQuestions).where(eq(gameQuestions.gameId, question.gameId));
    await db.insert(gameQuestions).values({ id, gameId: question.gameId, prompt: question.prompt, options, answerIndex: question.answerIndex, explanation: question.explanation || null, sortOrder: (maxOrder?.value ?? -1) + 1 });
    await db.insert(auditLogs).values({ id: crypto.randomUUID(), actorId: actor.user.id, action: "create", entity: "game_question", entityId: id });
  } catch (error) {
    throwPg("addGameQuestion", "No se pudo agregar la pregunta", error);
  }
  revalidatePath("/juegos");
  revalidatePath("/admin/juegos");
}

export async function createTestimonial(formData: FormData) {
  const actor = await requirePermission("content:manage");
  const parsed = testimonySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) throw new Error("Marca el consentimiento y escribe un testimonio válido.");
  const id = crypto.randomUUID();
  try {
    await getDb().insert(testimonials).values({ id, authorName: parsed.data.authorName || null, body: parsed.data.body, consentToPublish: true, status: parsed.data.status });
    await getDb().insert(auditLogs).values({ id: crypto.randomUUID(), actorId: actor.user.id, action: "create", entity: "testimonial", entityId: id });
  } catch (error) {
    throwPg("createTestimonial", "No se pudo guardar el testimonio", error);
  }
  revalidatePath("/comunidad");
  revalidatePath("/admin/testimonios");
}

export async function updateTestimonialStatus(formData: FormData) {
  const actor = await requirePermission("content:manage");
  const id = z.string().uuid().safeParse(formData.get("id"));
  const status = z.enum(["pending", "published"]).safeParse(formData.get("status"));
  if (!id.success || !status.success) throw new Error("Actualización inválida.");
  const db = getDb();
  try {
    const [entry] = await db.select({ consentToPublish: testimonials.consentToPublish }).from(testimonials).where(eq(testimonials.id, id.data)).limit(1);
    if (!entry || (status.data === "published" && !entry.consentToPublish)) throw new Error("Hace falta consentimiento explícito antes de publicar.");
    await db.update(testimonials).set({ status: status.data }).where(eq(testimonials.id, id.data));
    await db.insert(auditLogs).values({ id: crypto.randomUUID(), actorId: actor.user.id, action: `status_${status.data}`, entity: "testimonial", entityId: id.data });
  } catch (error) {
    throwPg("updateTestimonialStatus", "No se pudo actualizar el testimonio", error);
  }
  revalidatePath("/comunidad");
  revalidatePath("/admin/testimonios");
}
