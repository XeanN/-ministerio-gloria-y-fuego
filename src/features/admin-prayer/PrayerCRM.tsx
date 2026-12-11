// Orquestador cliente del flujo pastoral de peticiones de oración.
// Consume: types.ts, FiltersBar.tsx, PrayerCard.tsx. Usado por: app/admin/(panel)/peticiones/page.tsx.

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
}: {
  requests: PrayerRequestCRMItem[];
  team: TeamMemberOption[];
  counts: PrayerSummaryCounts;
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | PrayerStatus>("all");
  const [assigneeFilter, setAssigneeFilter] = useState<string>("all");

  const filteredRequests = useMemo(() => {
    const q = query.trim().toLowerCase();
    return requests.filter((item) => {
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
  }, [requests, query, statusFilter, assigneeFilter]);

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

      {filteredRequests.length > 0 ? (
        <ul className="space-y-4">
          {filteredRequests.map((item) => (
            <PrayerCard key={item.id} item={item} team={team} />
          ))}
        </ul>
      ) : (
        <div className="rounded-2xl border border-dashed border-calm/30 bg-white p-8 text-center text-sm text-muted-foreground">
          {requests.length === 0
            ? "Todavía no se han recibido peticiones."
            : "No encontramos peticiones que coincidan con los filtros seleccionados."}
        </div>
      )}
    </div>
  );
}
