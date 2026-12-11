// Resolución automática de slugs únicos por tabla para evitar colisiones UNIQUE en PostgreSQL.
// Consume: db, schema, pg-errors.ts. Usado por: src/features/cms/actions.ts.

import { and, eq, like, ne, or } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { events, games, posts, resources, sermons } from "@/lib/db/schema";

export { formatPgError } from "@/lib/db/pg-errors";

export type SluggedEntity = "content" | "sermons" | "resources" | "events" | "games";

function normalizeSlugBase(raw: string): string {
  const cleaned = raw
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return (cleaned || "registro").slice(0, 168);
}

/**
 * Busca si `rawSlug` o sus variantes `<slug>-N` ya existen en la tabla destino
 * y devuelve un slug único listo para insertar o actualizar.
 */
export async function resolveUniqueSlug(
  entity: SluggedEntity,
  rawSlug: string,
  excludeId?: string,
): Promise<string> {
  const base = normalizeSlugBase(rawSlug);
  const db = getDb();

  const tableMap = {
    content: posts,
    sermons,
    resources,
    events,
    games,
  } as const;

  const table = tableMap[entity];
  const matchCondition = or(eq(table.slug, base), like(table.slug, `${base}-%`));
  const whereClause = excludeId
    ? and(matchCondition, ne(table.id, excludeId))
    : matchCondition;

  const existing = await db.select({ slug: table.slug }).from(table).where(whereClause);
  const used = new Set(existing.map((row) => row.slug));

  if (!used.has(base)) return base;

  let suffix = 2;
  while (suffix < 1000) {
    const candidate = `${base}-${suffix}`;
    if (!used.has(candidate)) return candidate;
    suffix += 1;
  }

  return `${base}-${crypto.randomUUID().slice(0, 6)}`;
}

/** Detecta una violación UNIQUE sobre una columna slug (ej. `events_slug_unique`) en la cadena `error.cause`. */
function isSlugConflict(error: unknown): boolean {
  let cursor: unknown = error;
  for (let depth = 0; depth < 4 && cursor && typeof cursor === "object"; depth += 1) {
    const record = cursor as { code?: unknown; constraint?: unknown; cause?: unknown };
    if (record.code === "23505" && typeof record.constraint === "string" && record.constraint.endsWith("_slug_unique")) {
      return true;
    }
    cursor = record.cause;
  }
  return false;
}

/**
 * Resuelve un slug único y ejecuta la escritura. Si otra petición concurrente tomó el mismo
 * slug entre la consulta y el INSERT/UPDATE, reintenta una vez con un sufijo aleatorio.
 */
export async function writeWithUniqueSlug(
  entity: SluggedEntity,
  rawSlug: string,
  write: (slug: string) => Promise<unknown>,
  excludeId?: string,
): Promise<string> {
  const slug = await resolveUniqueSlug(entity, rawSlug, excludeId);
  try {
    await write(slug);
    return slug;
  } catch (error) {
    if (!isSlugConflict(error)) throw error;
    const retrySlug = `${slug}-${crypto.randomUUID().slice(0, 6)}`;
    await write(retrySlug);
    return retrySlug;
  }
}
