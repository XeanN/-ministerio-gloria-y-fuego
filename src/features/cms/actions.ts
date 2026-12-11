// Server actions del panel CMS para contenido editorial, prédicas, recursos, actividades, transmisiones y gastos.
// Consume: db, schema, schemas.ts, slug-and-errors.ts, pg-errors.ts, video.ts, permissions.ts.

"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { formatPgError } from "@/lib/db/pg-errors";
import { auditLogs, events, expenses, liveStreams, posts, resources, sermons } from "@/lib/db/schema";
import { isAllowedVideoUrl } from "@/lib/content/video";
import { requirePermission } from "@/lib/auth/permissions";
import {
  cmsDefinitions,
  createCmsSchema,
  inferResourceFileType,
  parseAmountCents,
  parseLimaDate,
  parseLimaDatetime,
  updateContentSchema,
  type CMSModule,
  type ManagedContent,
} from "./schemas";
import { writeWithUniqueSlug } from "./slug-and-errors";
import { setAdminNotice } from "@/lib/admin/notice";

const CMS_LABELS: Record<CMSModule, string> = {
  content: "El contenido", sermons: "La prédica", resources: "El recurso", events: "La actividad", streams: "La transmisión", expenses: "El gasto",
};

function throwPg(context: string, fallback: string, error: unknown): never {
  console.error(`[${context}]`, error);
  throw new Error(formatPgError(error, fallback));
}

export async function createCMSItem(module: CMSModule, formData: FormData) {
  const definition = cmsDefinitions[module];
  if (!definition) throw new Error("Módulo no válido.");
  const actor = await requirePermission(definition.permission);
  const parsed = createCmsSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) throw new Error("Revisa el título, el slug y los campos requeridos.");
  const value = parsed.data;
  if (module !== "expenses" && !value.slug && !value.title) throw new Error("El slug es obligatorio.");

  const id = crypto.randomUUID();
  const publishedAt = value.status === "published" ? new Date() : null;
  const db = getDb();

  try {
    const rawSlug = value.slug || value.title;
    if (module === "content") {
      await writeWithUniqueSlug("content", rawSlug, (slug) => db.insert(posts).values({
        id, title: value.title, slug, excerpt: value.description || null, body: value.body ?? "",
        status: value.status, coverUrl: value.coverUrl || null, categoryId: value.categoryId || null,
        publishedAt, authorId: actor.user.id,
      }));
    } else if (module === "sermons") {
      if (!value.url || !isAllowedVideoUrl(value.url)) throw new Error("Usa un enlace válido de YouTube o Facebook.");
      const videoUrl = value.url;
      await writeWithUniqueSlug("sermons", rawSlug, (slug) => db.insert(sermons).values({
        id, title: value.title, slug, description: value.description || null, videoUrl,
        speaker: value.speaker || null, scripture: value.scripture || null, status: value.status,
        publishedAt, authorId: actor.user.id,
        coverUrl: value.coverUrl || null,
      }));
    } else if (module === "resources") {
      if (!value.url) throw new Error("Agrega el enlace público del archivo.");
      const fileUrl = value.url;
      await writeWithUniqueSlug("resources", rawSlug, (slug) => db.insert(resources).values({
        id, title: value.title, slug, description: value.description || null, fileUrl,
        fileType: inferResourceFileType(fileUrl), status: value.status,
        coverUrl: value.coverUrl || null,
      }));
    } else if (module === "events") {
      const startsAt = parseLimaDatetime(value.startsAt);
      if (!startsAt) throw new Error("Indica una fecha de inicio válida.");
      const endsAt = value.endsAt ? parseLimaDatetime(value.endsAt) : null;
      if (value.endsAt && !endsAt) throw new Error("La fecha de fin no tiene un formato válido.");
      if (endsAt && endsAt < startsAt) throw new Error("La fecha de fin no puede ser anterior a la de inicio.");
      await writeWithUniqueSlug("events", rawSlug, (slug) => db.insert(events).values({
        id, title: value.title, slug, description: value.description || null,
        location: value.location || null, startsAt, endsAt, status: value.status, coverUrl: value.coverUrl || null,
      }));
    } else if (module === "streams") {
      if (!value.url || !isAllowedVideoUrl(value.url)) throw new Error("Usa un enlace HTTPS válido de YouTube o Facebook.");
      await db.insert(liveStreams).values({
        id, title: value.title, platform: new URL(value.url).hostname, url: value.url,
        status: value.status, isLive: value.status === "published",
      });
    } else if (module === "expenses") {
      const spentAt = parseLimaDate(value.startsAt);
      const amountCents = parseAmountCents(value.amount);
      if (!spentAt || !amountCents) throw new Error("Agrega una fecha válida y un monto positivo en soles (máx. 2 decimales).");
      await db.insert(expenses).values({
        id, description: value.title, category: value.speaker || "General",
        amount: amountCents, spentAt, createdBy: actor.user.id,
      });
    }

    await db.insert(auditLogs).values({ id: crypto.randomUUID(), actorId: actor.user.id, action: "create", entity: module, entityId: id });
  } catch (error) {
    throwPg(`createCMSItem:${module}`, `Error al guardar en ${module}`, error);
  }

  revalidatePath(definition.path);
  revalidatePath("/");
  if (module === "events") revalidatePath("/actividades");
  await setAdminNotice("created", `${CMS_LABELS[module]} se creó correctamente.`);
}

export async function updateContent(module: ManagedContent, formData: FormData) {
  const definition = cmsDefinitions[module];
  const actor = await requirePermission(definition.permission);
  const parsed = updateContentSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) throw new Error("Revisa los campos del formulario.");
  const v = parsed.data;
  const db = getDb();
  const publishedAt = v.status === "published" ? new Date() : null;

  try {
    // Si no llega slug se conserva el actual; si llega, se resuelve único excluyendo el propio registro.
    const saveWithSlug = (entity: "content" | "sermons" | "resources" | "events", save: (slug?: string) => Promise<unknown>) =>
      v.slug ? writeWithUniqueSlug(entity, v.slug, save, v.id) : save();

    if (module === "content") {
      await saveWithSlug("content", (slug) => db.update(posts).set({
        title: v.title, ...(slug ? { slug } : {}), excerpt: v.description || null, body: v.body ?? "",
        status: v.status, publishedAt, coverUrl: v.coverUrl || null, categoryId: v.categoryId || null, updatedAt: new Date(),
      }).where(eq(posts.id, v.id)));
    } else if (module === "sermons") {
      if (v.url && !isAllowedVideoUrl(v.url)) throw new Error("Usa un enlace válido de YouTube o Facebook.");
      await saveWithSlug("sermons", (slug) => db.update(sermons).set({
        title: v.title, ...(slug ? { slug } : {}), coverUrl: v.coverUrl || null, description: v.description || null, speaker: v.speaker || null,
        ...(v.url ? { videoUrl: v.url } : {}), scripture: v.scripture || null, status: v.status, publishedAt, updatedAt: new Date(),
      }).where(eq(sermons.id, v.id)));
    } else if (module === "resources") {
      await saveWithSlug("resources", (slug) => db.update(resources).set({
        title: v.title, ...(slug ? { slug } : {}), coverUrl: v.coverUrl || null, description: v.description || null,
        ...(v.url ? { fileUrl: v.url, fileType: inferResourceFileType(v.url) } : {}), status: v.status, updatedAt: new Date(),
      }).where(eq(resources.id, v.id)));
    } else if (module === "events") {
      const startsAt = parseLimaDatetime(v.startsAt) ?? undefined;
      const endsAt = v.endsAt ? parseLimaDatetime(v.endsAt) : null;
      if (v.endsAt && !endsAt) throw new Error("La fecha de fin no tiene un formato válido.");
      if (startsAt && endsAt && endsAt < startsAt) throw new Error("La fecha de fin no puede ser anterior a la de inicio.");
      await saveWithSlug("events", (slug) => db.update(events).set({
        title: v.title, ...(slug ? { slug } : {}), description: v.description || null,
        location: v.location || null, ...(startsAt ? { startsAt } : {}), endsAt, status: v.status, coverUrl: v.coverUrl || null, updatedAt: new Date(),
      }).where(eq(events.id, v.id)));
    } else if (module === "streams") {
      if (v.url && !isAllowedVideoUrl(v.url)) throw new Error("Usa un enlace HTTPS válido de YouTube o Facebook.");
      await db.update(liveStreams).set({
        title: v.title, ...(v.url ? { url: v.url, platform: new URL(v.url).hostname } : {}),
        status: v.status, isLive: v.status === "published", updatedAt: new Date(),
      }).where(eq(liveStreams.id, v.id));
    }

    await db.insert(auditLogs).values({ id: crypto.randomUUID(), actorId: actor.user.id, action: "update", entity: module, entityId: v.id });
  } catch (error) {
    throwPg(`updateContent:${module}`, `Error al actualizar en ${module}`, error);
  }

  revalidatePath(definition.path);
  revalidatePath("/");
  if (module === "events") revalidatePath("/actividades");
  await setAdminNotice("updated", `${CMS_LABELS[module]} se actualizó correctamente.`);
}

export async function updateContentStatus(module: ManagedContent, formData: FormData) {
  const definition = cmsDefinitions[module];
  const actor = await requirePermission(definition.permission);
  const id = z.string().uuid().safeParse(formData.get("id"));
  const status = z.enum(["draft", "published"]).safeParse(formData.get("status"));
  if (!id.success || !status.success) throw new Error("Actualización inválida.");
  const publishedAt = status.data === "published" ? new Date() : null;
  const db = getDb();

  try {
    if (module === "content") await db.update(posts).set({ status: status.data, publishedAt, updatedAt: new Date() }).where(eq(posts.id, id.data));
    else if (module === "sermons") await db.update(sermons).set({ status: status.data, publishedAt, updatedAt: new Date() }).where(eq(sermons.id, id.data));
    else if (module === "resources") await db.update(resources).set({ status: status.data, updatedAt: new Date() }).where(eq(resources.id, id.data));
    else if (module === "events") await db.update(events).set({ status: status.data, updatedAt: new Date() }).where(eq(events.id, id.data));
    else await db.update(liveStreams).set({ status: status.data, isLive: status.data === "published", updatedAt: new Date() }).where(eq(liveStreams.id, id.data));
    await db.insert(auditLogs).values({ id: crypto.randomUUID(), actorId: actor.user.id, action: `status_${status.data}`, entity: module, entityId: id.data });
  } catch (error) {
    throwPg(`updateContentStatus:${module}`, "No se pudo actualizar el estado", error);
  }

  revalidatePath(definition.path);
  revalidatePath("/");
  if (module === "events") revalidatePath("/actividades");
  await setAdminNotice("updated", `Se actualizó el estado: ${CMS_LABELS[module].toLowerCase()}.`);
}

export async function deleteContent(module: ManagedContent, formData: FormData) {
  const actor = await requirePermission("content:manage");
  if (actor.role !== "admin") throw new Error("Solo administración puede eliminar registros.");
  const id = z.string().uuid().safeParse(formData.get("id"));
  if (!id.success) throw new Error("Registro inválido.");
  const db = getDb();

  try {
    if (module === "content") await db.delete(posts).where(eq(posts.id, id.data));
    else if (module === "sermons") await db.delete(sermons).where(eq(sermons.id, id.data));
    else if (module === "resources") await db.delete(resources).where(eq(resources.id, id.data));
    else if (module === "events") await db.delete(events).where(eq(events.id, id.data));
    else await db.delete(liveStreams).where(eq(liveStreams.id, id.data));
    await db.insert(auditLogs).values({ id: crypto.randomUUID(), actorId: actor.user.id, action: "delete", entity: module, entityId: id.data });
  } catch (error) {
    throwPg(`deleteContent:${module}`, "No se pudo eliminar el registro", error);
  }

  revalidatePath(cmsDefinitions[module].path);
  revalidatePath("/");
  if (module === "events") revalidatePath("/actividades");
  await setAdminNotice("deleted", `${CMS_LABELS[module]} se eliminó.`);
}
