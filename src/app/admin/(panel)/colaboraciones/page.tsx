// Página del panel: registro de colaboraciones voluntarias con balance del mes/acumulado, filtro mensual y CSV.
// Consume: permissions, cms/admin-ops-actions (recordDonation) y features/admin-finance.

import { recordDonation } from "@/features/cms/admin-ops-actions";
import { FinanceOverview } from "@/features/admin-finance/FinanceOverview";
import { LedgerList } from "@/features/admin-finance/LedgerList";
import { fetchFinanceSummary, fetchMonthDonations } from "@/features/admin-finance/queries";
import { parsePeriod } from "@/features/admin-finance/types";
import { requirePermission } from "@/lib/auth/permissions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const dynamic = "force-dynamic";

export default async function DonationsAdminPage({ searchParams }: { searchParams: Promise<{ mes?: string }> }) {
  await requirePermission("finance:manage");
  const period = parsePeriod((await searchParams).mes);
  const [summary, rows] = await Promise.all([fetchFinanceSummary(period), fetchMonthDonations(period)]);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <p className="text-sm font-medium text-calm">Tesorería</p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-night">Colaboraciones voluntarias</h1>
        <p className="mt-2 text-muted-foreground">Registro interno de aportes. La colaboración es voluntaria.</p>
      </div>

      <FinanceOverview period={period} summary={summary} basePath="/admin/colaboraciones" />

      <form action={recordDonation} className="grid gap-4 rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] p-6 shadow-warm sm:grid-cols-2">
        <h2 className="font-serif text-lg font-semibold text-[#1F2421] sm:col-span-2">Registrar aporte</h2>
        <label className="space-y-2 text-sm font-medium">Monto (S/)<Input name="amount" type="number" min="0.01" step="0.01" required /></label>
        <label className="space-y-2 text-sm font-medium">Fecha<Input name="receivedAt" type="datetime-local" required /></label>
        <label className="space-y-2 text-sm font-medium">Medio (opcional)<Input name="method" placeholder="Yape, efectivo…" maxLength={80} /></label>
        <label className="space-y-2 text-sm font-medium">Referencia interna (opcional)<Input name="reference" maxLength={120} /></label>
        <div className="sm:col-span-2"><Button>Registrar aporte</Button></div>
      </form>

      <LedgerList
        title="Aportes"
        rows={rows}
        period={period}
        filePrefix="colaboraciones"
        conceptHeader="Referencia"
        categoryHeader="Medio"
        emptyText="No hay aportes registrados en este mes."
      />
    </div>
  );
}
