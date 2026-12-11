// Página del panel: registro de gastos con balance del mes/acumulado, filtro mensual y exportación CSV.
// Consume: permissions, cms/actions (createCMSItem para "expenses") y features/admin-finance.

import { createCMSItem } from "@/features/cms/actions";
import { FinanceOverview } from "@/features/admin-finance/FinanceOverview";
import { LedgerList } from "@/features/admin-finance/LedgerList";
import { fetchFinanceSummary, fetchMonthExpenses } from "@/features/admin-finance/queries";
import { parsePeriod } from "@/features/admin-finance/types";
import { requirePermission } from "@/lib/auth/permissions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const dynamic = "force-dynamic";

export default async function ExpensesAdminPage({ searchParams }: { searchParams: Promise<{ mes?: string }> }) {
  await requirePermission("finance:manage");
  const period = parsePeriod((await searchParams).mes);
  const [summary, rows] = await Promise.all([fetchFinanceSummary(period), fetchMonthExpenses(period)]);
  const createExpense = createCMSItem.bind(null, "expenses");

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <p className="text-sm font-medium text-calm">Tesorería</p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-night">Gastos</h1>
        <p className="mt-2 text-muted-foreground">Registra gastos y fechas para llevar una cuenta transparente.</p>
      </div>

      <FinanceOverview period={period} summary={summary} basePath="/admin/gastos" />

      <form action={createExpense} className="grid gap-4 rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] p-6 shadow-warm sm:grid-cols-2">
        <h2 className="font-serif text-lg font-semibold text-[#1F2421] sm:col-span-2">Registrar gasto</h2>
        <label className="space-y-2 text-sm font-medium sm:col-span-2">Descripción del gasto<Input name="title" required minLength={2} maxLength={180} /></label>
        <label className="space-y-2 text-sm font-medium">Monto (S/)<Input name="amount" type="number" min="0.01" step="0.01" required /></label>
        <label className="space-y-2 text-sm font-medium">Fecha del gasto<Input name="startsAt" type="date" required /></label>
        <label className="space-y-2 text-sm font-medium sm:col-span-2">Categoría (opcional)<Input name="speaker" maxLength={120} placeholder="Alquiler, servicios, sonido…" /></label>
        <div className="sm:col-span-2"><Button>Registrar gasto</Button></div>
      </form>

      <LedgerList
        title="Gastos"
        rows={rows}
        period={period}
        filePrefix="gastos"
        conceptHeader="Descripción"
        categoryHeader="Categoría"
        emptyText="No hay gastos registrados en este mes."
      />
    </div>
  );
}
