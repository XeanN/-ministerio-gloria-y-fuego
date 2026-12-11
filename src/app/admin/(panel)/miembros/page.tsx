// Página del panel: directorio de miembros, primeras visitas y familias con alertas de cumpleaños.
// Consume: permissions.ts, features/admin-members/queries.ts y MembersCRM.tsx.

import { MembersCRM } from "@/features/admin-members/MembersCRM";
import { fetchMembersData } from "@/features/admin-members/queries";
import { requirePermission } from "@/lib/auth/permissions";

export const dynamic = "force-dynamic";

export default async function MembersAdminPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const actor = await requirePermission("members:manage");
  const { q } = await searchParams;
  const { members, counts, birthdaysThisMonth, birthdaysThisWeek } = await fetchMembersData();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <p className="text-sm font-medium text-calm">Cuidado pastoral</p>
        <h1 className="font-serif mt-1 text-3xl font-semibold text-night">Miembros y visitas</h1>
        <p className="mt-2 text-muted-foreground">
          Directorio confidencial de miembros, primeras visitas y familias. Las notas pastorales solo son visibles para el equipo del panel.
        </p>
      </div>

      <MembersCRM
        members={members}
        counts={counts}
        birthdaysThisMonth={birthdaysThisMonth}
        birthdaysThisWeek={birthdaysThisWeek}
        initialQuery={typeof q === "string" ? q.slice(0, 120) : ""}
        canDelete={actor.role === "admin"}
      />
    </div>
  );
}
