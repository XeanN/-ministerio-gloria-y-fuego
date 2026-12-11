// Página administrativa de Actividades: CRUD CMS de eventos + gestión de asistencia y servidores.
// Consume: permissions.ts, AdminModulePage, admin-events/queries.ts y EventsRosterSection.tsx.

import { AdminModulePage } from "@/components/admin/module-page";
import { EventsRosterSection } from "@/features/admin-events/EventsRosterSection";
import { fetchEventsWithRoster } from "@/features/admin-events/queries";
import { requirePermission } from "@/lib/auth/permissions";

export const dynamic = "force-dynamic";

export default async function EventsAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  await requirePermission("content:manage");
  const sp = await searchParams;
  const rosterEvents = await fetchEventsWithRoster(sp?.q, sp?.status);

  return (
    <div className="space-y-10">
      <AdminModulePage
        title="Actividades"
        description="Registra actividades, horarios confirmados, asistencia y equipo de servidores."
        permission="content:manage"
        module="events"
        searchParams={sp}
      />

      <EventsRosterSection events={rosterEvents} />
    </div>
  );
}
