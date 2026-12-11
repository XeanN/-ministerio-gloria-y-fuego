// Tarjetas de balance (ingresos, egresos y saldo del mes y acumulado) y filtro por mes/año vía querystring.
// Consume: types.ts. Usado por: colaboraciones/page.tsx y gastos/page.tsx.

import Link from "next/link";
import { formatPen, periodLabel, periodValue, type FinancePeriod, type FinanceSummary, type FinanceTotals } from "./types";

function TotalsRow({ title, totals }: { title: string; totals: FinanceTotals }) {
  const cards = [
    { label: "Ingresos", value: totals.incomeCents, tone: "text-[#4A6B5D]" },
    { label: "Egresos", value: totals.expenseCents, tone: "text-[#B07628]" },
    { label: "Saldo neto", value: totals.netCents, tone: totals.netCents < 0 ? "text-red-700" : "text-[#1B365D]" },
  ];
  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase">{title}</p>
      <div className="mt-2 grid gap-3 sm:grid-cols-3">
        {cards.map((card) => (
          <div key={card.label} className="rounded-2xl border border-[#1B365D]/10 bg-[#FAF8F5] p-4 shadow-warm">
            <p className="text-xs font-medium text-muted-foreground">{card.label}</p>
            <p className={`mt-1 font-serif text-2xl font-semibold ${card.tone}`}>{formatPen(card.value)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FinanceOverview({ period, summary, basePath }: { period: FinancePeriod; summary: FinanceSummary; basePath: string }) {
  return (
    <section aria-label="Balance financiero" className="space-y-5 rounded-3xl bg-[#EEF3F0] p-5 sm:p-6">
      <form method="get" action={basePath} className="flex flex-wrap items-end gap-3">
        <label className="space-y-1 text-sm font-medium text-[#1F2421]">
          Mes y año
          <input
            type="month"
            name="mes"
            defaultValue={periodValue(period)}
            className="block h-10 rounded-xl border border-[#1B365D]/15 bg-[#FAF8F5] px-3 text-sm text-[#1F2421]"
          />
        </label>
        <button type="submit" className="h-10 cursor-pointer rounded-full bg-[#1B365D] px-5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#284875]">
          Ver mes
        </button>
        <Link href={basePath} className="inline-flex h-10 items-center rounded-full px-3 text-sm font-medium text-[#4A6B5D] hover:underline">
          Mes actual
        </Link>
      </form>
      <TotalsRow title={`Balance de ${periodLabel(period)}`} totals={summary.month} />
      <TotalsRow title={`Acumulado al cierre de ${periodLabel(period)}`} totals={summary.accumulated} />
    </section>
  );
}
