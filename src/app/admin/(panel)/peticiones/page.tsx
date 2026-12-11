// Página del panel para gestionar peticiones de oración privadas con flujo pastoral CRM.
// Consume: permissions.ts, features/admin-prayer/queries.ts y PrayerCRM.tsx.

import { PrayerCRM } from "@/features/admin-prayer/PrayerCRM";
import { fetchPrayerCRMData } from "@/features/admin-prayer/queries";
import { requirePermission } from "@/lib/auth/permissions";

export const dynamic = "force-dynamic";

export default async function PrayerAdminPage() {
  const actor = await requirePermission("prayer:manage");
  const { requests, team, counts } = await fetchPrayerCRMData();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <p className="text-sm font-medium text-calm">Cuidado pastoral</p>
        <h1 className="font-serif mt-1 text-3xl font-semibold text-night">Peticiones de oración</h1>
        <p className="mt-2 text-muted-foreground">
          Contenido confidencial visible únicamente para intercesores y administración. Asigna responsables y registra notas de seguimiento.
        </p>
      </div>

      <PrayerCRM requests={requests} team={team} counts={counts} canDelete={actor.role === "admin"} />
    </div>
  );
}
