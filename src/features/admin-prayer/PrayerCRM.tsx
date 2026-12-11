// Orquestador cliente del flujo pastoral de peticiones de oración.
// Consume: types.ts, FiltersBar.tsx, PrayerCard.tsx (que incluye archivar/eliminar). Usado por: app/admin/(panel)/peticiones/page.tsx.

"use client";

import { useMemo, useState } from "react";
import { FiltersBar } from "./FiltersBar";
import { PrayerCard } from "./PrayerCard";
import type {
  PrayerRequestCRMItem,
  PrayerStatus,
  PrayerSummaryCounts,
  TeamMemberOption,
} from "./types";

export function PrayerCRM({
  requests,
  team,
  counts,
  canDelete,
}: {
  canDelete: boolean;
  requests: PrayerRequestCRMItem[];
  team: TeamMemberOption[];
  counts: PrayerSummaryCounts;
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | PrayerStatus>("all");
  const [assigneeFilter, setAssigneeFilter] = useState<string>("all");
  const [showArchived, setShowArchived] = useState(false);

  const filteredRequests = useMemo(() => {
    const q = query.trim().toLowerCase();
    return requests.filter((item) => {
      if (Boolean(item.archivedAt) !== showArchived) return false;
      const matchesStatus = statusFilter === "all" || item.status === statusFilter;
      const matchesAssignee =
        assigneeFilter === "all" ||
        (assigneeFilter === "unassigned" && !item.assignedTo && item.assignments.length === 0) ||
        item.assignedTo === assigneeFilter ||
        item.assignments.some((a) => a.userId === assigneeFilter);
      const matchesQuery =
        !q ||
        (item.name ?? "").toLowerCase().includes(q) ||
        (item.contact ?? "").toLowerCase().includes(q) ||
        item.request.toLowerCase().includes(q);

      return matchesStatus && matchesAssignee && matchesQuery;
    });
  }, [requests, query, statusFilter, assigneeFilter, showArchived]);

  return (
    <div className="space-y-6">
      <FiltersBar
        query={query}
        onQueryChange={setQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        assigneeFilter={assigneeFilter}
        onAssigneeFilterChange={setAssigneeFilter}
        team={team}
        counts={counts}
        visibleCount={filteredRequests.length}
      />

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setShowArchived((v) => !v)}
          aria-pressed={showArchived}
          className="inline-flex min-h-9 cursor-pointer items-center rounded-full border border-[#1B365D]/15 bg-[#FAF8F5] px-4 text-xs font-semibold text-[#1B365D] transition hover:bg-[#F2EFE9]"
        >
          {showArchived ? "Volver a la bandeja" : `Ver archivadas (${counts.archivedCount})`}
        </button>
      </div>

      {filteredRequests.length > 0 ? (
        <ul className="space-y-4">
          {filteredRequests.map((item) => (
            <PrayerCard key={item.id} item={item} team={team} canDelete={canDelete} />
          ))}
        </ul>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#4A6B5D]/30 bg-[#FAF8F5]/70 p-8 text-center text-sm text-muted-foreground">
          {showArchived
            ? "No hay peticiones archivadas."
            : requests.length === 0
            ? "Todavía no se han recibido peticiones."
            : "No encontramos peticiones que coincidan con los filtros seleccionados."}
        </div>
      )}
    </div>
  );
}
