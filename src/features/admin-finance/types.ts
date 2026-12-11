// Tipos y helpers puros del balance financiero: periodo mes/año en hora de Lima, montos en soles y filas del libro.
// Sin dependencias internas. Usado por: queries.ts, FinanceOverview.tsx, LedgerList.tsx y CsvExportButton.tsx.

export type FinancePeriod = { year: number; month: number };

export type FinanceTotals = { incomeCents: number; expenseCents: number; netCents: number };

export type FinanceSummary = { month: FinanceTotals; accumulated: FinanceTotals };

export type LedgerRow = {
  id: string;
  /** Fecha ISO del movimiento. */
  date: string;
  concept: string;
  category: string;
  amountCents: number;
};

/** Mes actual en Lima (Perú no usa horario de verano: UTC-5 fijo). */
export function currentLimaPeriod(now: Date = new Date()): FinancePeriod {
  const lima = new Date(now.getTime() - 5 * 3_600_000);
  return { year: lima.getUTCFullYear(), month: lima.getUTCMonth() + 1 };
}

/** Lee "YYYY-MM" del filtro; si es inválido o futuro lejano, usa el mes actual. */
export function parsePeriod(raw: string | undefined): FinancePeriod {
  const match = /^(\d{4})-(\d{2})$/.exec(raw ?? "");
  if (!match) return currentLimaPeriod();
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (year < 2000 || year > 2100 || month < 1 || month > 12) return currentLimaPeriod();
  return { year, month };
}

export function periodValue({ year, month }: FinancePeriod): string {
  return `${year}-${String(month).padStart(2, "0")}`;
}

export function periodLabel({ year, month }: FinancePeriod): string {
  const name = new Date(Date.UTC(year, month - 1, 1)).toLocaleString("es-PE", { month: "long", timeZone: "UTC" });
  return `${name} ${year}`;
}

/** Límites [inicio, fin) del mes en UTC, equivalentes a la medianoche de Lima. */
export function periodBounds({ year, month }: FinancePeriod): { start: Date; end: Date } {
  return { start: new Date(Date.UTC(year, month - 1, 1, 5)), end: new Date(Date.UTC(year, month, 1, 5)) };
}

export function formatPen(cents: number): string {
  return `S/ ${(cents / 100).toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatLimaDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es-PE", { timeZone: "America/Lima", day: "2-digit", month: "2-digit", year: "numeric" });
}
