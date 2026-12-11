// Consultas de base de datos para AdminModulePage agrupadas por módulo CMS.
// Consume: schema, drizzle. Provee: Row type, fetchModuleRows, fetchCategories.

import { getDb } from "@/lib/db";
import { events, liveStreams, posts, resources, sermons, categories as categoriesTable, expenses } from "@/lib/db/schema";
import { ilike, and, eq, desc, inArray } from "drizzle-orm";
import { STUDY_THEMES, STUDY_THEME_SLUGS } from "@/lib/content/study-helpers";
import type { CMSModule } from "@/features/cms/schemas";

export type Row = {
  id: string;
  title: string;
  status: string;
  detail: string;
  slug?: string | null;
  body?: string | null;
  description?: string | null;
  coverUrl?: string | null;
  categoryId?: string | null;
  speaker?: string | null;
  scripture?: string | null;
  videoUrl?: string | null;
  fileUrl?: string | null;
  location?: string | null;
  startsAt?: Date | null;
  endsAt?: Date | null;
  url?: string | null;
};

export function toDatetimeLocal(date: Date | null | undefined): string {
  if (!date) return "";
  return new Date(date.getTime() - 5 * 60 * 60 * 1000).toISOString().slice(0, 16);
}

/** Las 4 categorías oficiales de /ensenanzas; crea las que falten (sin migración: son datos). */
export async function fetchCategories(): Promise<{ id: string; name: string }[]> {
  const db = getDb();
  const slugs = STUDY_THEMES.map((theme) => STUDY_THEME_SLUGS[theme]);
  const read = () => db.select({ id: categoriesTable.id, slug: categoriesTable.slug }).from(categoriesTable).where(inArray(categoriesTable.slug, slugs));
  let rows = await read();
  const missing = STUDY_THEMES.filter((theme) => !rows.some((r) => r.slug === STUDY_THEME_SLUGS[theme]));
  if (missing.length) {
    await db.insert(categoriesTable)
      .values(missing.map((name) => ({ id: crypto.randomUUID(), name, slug: STUDY_THEME_SLUGS[name] })))
      .onConflictDoNothing({ target: categoriesTable.slug });
    rows = await read();
  }
  // Nombre oficial exacto (el mismo texto que filtra /ensenanzas), en el orden de los filtros públicos.
  return STUDY_THEMES.flatMap((name) => {
    const row = rows.find((r) => r.slug === STUDY_THEME_SLUGS[name]);
    return row ? [{ id: row.id, name }] : [];
  });
}

export async function fetchModuleRows(
  module: CMSModule,
  q: string,
  sf: string,
): Promise<{ rows: Row[]; cats: { id: string; name: string }[] }> {
  const db = getDb();
  let rows: Row[] = [];
  let cats: { id: string; name: string }[] = [];

  if (module === "content") {
    cats = await fetchCategories();
    const where = and(
      q ? ilike(posts.title, `%${q}%`) : undefined,
      sf !== "all" ? eq(posts.status, sf) : undefined,
    );
    rows = (
      await db
        .select({
          id: posts.id,
          title: posts.title,
          status: posts.status,
          detail: posts.slug,
          slug: posts.slug,
          body: posts.body,
          description: posts.excerpt,
          coverUrl: posts.coverUrl,
          categoryId: posts.categoryId,
        })
        .from(posts)
        .where(where)
        .orderBy(desc(posts.createdAt))
    ).map((r) => ({ ...r, status: r.status ?? "draft", detail: `/${r.detail}` }));
  }

  if (module === "sermons") {
    const where = and(
      q ? ilike(sermons.title, `%${q}%`) : undefined,
      sf !== "all" ? eq(sermons.status, sf) : undefined,
    );
    rows = (
      await db
        .select({
          id: sermons.id,
          title: sermons.title,
          status: sermons.status,
          detail: sermons.speaker,
          slug: sermons.slug,
          description: sermons.description,
          speaker: sermons.speaker,
          videoUrl: sermons.videoUrl,
          coverUrl: sermons.coverUrl,
          scripture: sermons.scripture,
        })
        .from(sermons)
        .where(where)
        .orderBy(desc(sermons.createdAt))
    ).map((r) => ({
      ...r,
      status: r.status ?? "draft",
      detail: r.detail ?? "Predicador pendiente",
    }));
  }

  if (module === "resources") {
    const where = and(
      q ? ilike(resources.title, `%${q}%`) : undefined,
      sf !== "all" ? eq(resources.status, sf) : undefined,
    );
    rows = (
      await db
        .select({
          id: resources.id,
          title: resources.title,
          status: resources.status,
          detail: resources.fileType,
          slug: resources.slug,
          description: resources.description,
          fileUrl: resources.fileUrl,
          coverUrl: resources.coverUrl,
        })
        .from(resources)
        .where(where)
        .orderBy(desc(resources.createdAt))
    ).map((r) => ({ ...r, status: r.status ?? "draft", detail: r.detail ?? "archivo" }));
  }

  if (module === "events") {
    const where = and(
      q ? ilike(events.title, `%${q}%`) : undefined,
      sf !== "all" ? eq(events.status, sf) : undefined,
    );
    rows = (
      await db
        .select({
          id: events.id,
          title: events.title,
          status: events.status,
          detail: events.startsAt,
          slug: events.slug,
          description: events.description,
          location: events.location,
          startsAt: events.startsAt,
          endsAt: events.endsAt,
          coverUrl: events.coverUrl,
        })
        .from(events)
        .where(where)
        .orderBy(desc(events.createdAt))
    ).map((r) => ({
      ...r,
      status: r.status ?? "draft",
      // Hora de Lima: el servidor corre en UTC y sin timeZone mostraría 2:00 p. m. para las 9:00.
      detail: new Date(r.detail).toLocaleString("es-PE", { timeZone: "America/Lima" }),
    }));
  }

  if (module === "streams") {
    rows = (
      await db
        .select({
          id: liveStreams.id,
          title: liveStreams.title,
          status: liveStreams.status,
          detail: liveStreams.platform,
          url: liveStreams.url,
        })
        .from(liveStreams)
        .orderBy(desc(liveStreams.createdAt))
    ).map((r) => ({ ...r, status: r.status ?? "draft", detail: r.detail ?? "Plataforma" }));
  }

  if (module === "expenses") {
    rows = (
      await db
        .select({
          id: expenses.id,
          title: expenses.description,
          status: expenses.category,
          detail: expenses.spentAt,
        })
        .from(expenses)
        .orderBy(desc(expenses.createdAt))
    ).map((r) => ({
      ...r,
      status: r.status ?? "General",
      detail: new Date(r.detail).toLocaleDateString("es-PE", { timeZone: "America/Lima" }),
    }));
  }

  return { rows, cats };
}
