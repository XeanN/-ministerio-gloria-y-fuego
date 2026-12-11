// Helper compartido para extraer códigos, restricciones y detalles reales de PostgreSQL/Neon (error.cause).
// Usado por: src/features/cms/actions.ts, admin-prayer/actions.ts, admin-events/actions.ts.

type PgCauseLike = {
  code?: unknown;
  detail?: unknown;
  constraint?: unknown;
  message?: unknown;
  cause?: unknown;
};

const PG_ERROR_HINTS: Record<string, string> = {
  "23505": "Ya existe un registro con ese mismo valor único",
  "23503": "El elemento relacionado no existe o fue eliminado",
  "23502": "Falta un campo obligatorio",
  "22P02": "Formato de identificador, fecha o número inválido",
  "22003": "El valor numérico excede el rango permitido",
};

/**
 * Recorre `error.cause` para devolver el detalle real de PostgreSQL en mensajes claros para la UI.
 */
export function formatPgError(error: unknown, fallback: string): string {
  let cursor: unknown = error;
  let pgCause: PgCauseLike | null = null;

  for (let depth = 0; depth < 4 && cursor && typeof cursor === "object"; depth += 1) {
    const record = cursor as PgCauseLike;
    if (record.code || record.detail || record.constraint || (depth > 0 && record.message)) {
      pgCause = record;
    }
    cursor = record.cause;
  }

  if (pgCause) {
    const code = typeof pgCause.code === "string" ? pgCause.code : null;
    const detail = typeof pgCause.detail === "string" ? pgCause.detail : null;
    const constraint = typeof pgCause.constraint === "string" ? pgCause.constraint : null;
    const msg = typeof pgCause.message === "string" ? pgCause.message : null;
    const hint = code ? PG_ERROR_HINTS[code] : null;
    const parts = [
      hint ?? fallback,
      code ? `[PG ${code}${constraint ? ` · ${constraint}` : ""}]` : null,
      detail || msg,
    ].filter(Boolean);
    return parts.join(": ");
  }

  if (error instanceof Error && error.message) {
    return error.message.startsWith("Failed query:") ? `${fallback}: ${error.message}` : error.message;
  }

  return fallback;
}
