// Lista de movimientos del mes (aportes o gastos) con total y botón de exportación CSV.
// Consume: types.ts y CsvExportButton.tsx. Usado por: colaboraciones/page.tsx y gastos/page.tsx.

import { CsvExportButton } from "./CsvExportButton";
import { formatLimaDate, formatPen, periodLabel, periodValue, type FinancePeriod, type LedgerRow } from "./types";

export function LedgerList({
  title,
  rows,
  period,
  filePrefix,
  conceptHeader,
  categoryHeader,
  emptyText,
}: {
  title: string;
  rows: LedgerRow[];
  period: FinancePeriod;
  filePrefix: string;
  conceptHeader: string;
  categoryHeader: string;
  emptyText: string;
}) {
  const total = rows.reduce((sum, row) => sum + row.amountCents, 0);
  return (
    <section className="overflow-hidden rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] shadow-warm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DDD3] px-5 py-4">
        <h2 className="font-serif text-lg font-semibold text-[#1F2421]">
          {title} · <span className="capitalize">{periodLabel(period)}</span> ({rows.length})
        </h2>
        <CsvExportButton
          rows={rows}
          filename={`${filePrefix}-${periodValue(period)}.csv`}
          conceptHeader={conceptHeader}
          categoryHeader={categoryHeader}
        />
      </div>
      {rows.length ? (
        <ul className="divide-y divide-[#E2DDD3]">
          {rows.map((row) => (
            <li key={row.id} className="flex flex-wrap justify-between gap-x-4 gap-y-1 px-5 py-3.5 text-sm">
              <span className="min-w-0 text-[#1F2421]">
                <span className="text-muted-foreground">{formatLimaDate(row.date)}</span> · {row.concept}
                <span className="ml-2 rounded-full bg-[#EEF3F0] px-2 py-0.5 text-[11px] font-semibold text-[#385448]">{row.category}</span>
              </span>
              <strong className="text-[#1B365D]">{formatPen(row.amountCents)}</strong>
            </li>
          ))}
          <li className="flex justify-between px-5 py-3.5 text-sm font-semibold">
            <span>Total del mes</span>
            <span className="text-[#1B365D]">{formatPen(total)}</span>
          </li>
        </ul>
      ) : (
        <p className="p-5 text-sm text-muted-foreground">{emptyText}</p>
      )}
    </section>
  );
}
