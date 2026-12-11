// Barra de búsqueda, métricas resumidas y filtros por estado y responsable para peticiones.
// Consume: types.ts. Usado por: PrayerCRM.tsx.

"use client";

import { Search, X } from "lucide-react";
import type { PrayerStatus, PrayerSummaryCounts, TeamMemberOption } from "./types";

type FiltersBarProps = {
  query: string;
  onQueryChange: (value: string) => void;
  statusFilter: "all" | PrayerStatus;
  onStatusFilterChange: (value: "all" | PrayerStatus) => void;
  assigneeFilter: string;
  onAssigneeFilterChange: (value: string) => void;
  team: TeamMemberOption[];
  counts: PrayerSummaryCounts;
  visibleCount: number;
};

export function FiltersBar({
  query,
  onQueryChange,
  statusFilter,
  onStatusFilterChange,
  assigneeFilter,
  onAssigneeFilterChange,
  team,
  counts,
  visibleCount,
}: FiltersBarProps) {
  const hasFilters = Boolean(query.trim()) || statusFilter !== "all" || assigneeFilter !== "all";

  return (
    <div className="space-y-4">
      {/* Contadores rápidos */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Total recibidas", value: counts.total, filter: "all" as const },
          { label: "Nuevas", value: counts.newCount, filter: "new" as const },
          { label: "En seguimiento", value: counts.assignedCount + counts.inProgressCount, filter: "in_progress" as const },
          { label: "Cerradas", value: counts.closedCount, filter: "closed" as const },
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onStatusFilterChange(item.filter)}
            className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
              statusFilter === item.filter
                ? "border-calm bg-sage/60"
                : "border-[#E2DDD3] bg-[#FAF8F5] hover:border-calm/40"
            }`}
          >
            <p className="text-xs font-medium text-muted-foreground">{item.label}</p>
            <p className="mt-1 font-serif text-2xl font-semibold text-night">{item.value}</p>
          </button>
        ))}
      </div>

      {/* Buscador y selects */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#E2DDD3] bg-[#FAF8F5] shadow-warm p-4">
        <div className="flex min-h-10 flex-1 items-center gap-2 rounded-lg border border-input bg-[#FAF8F5] px-3 sm:min-w-64">
          <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          <label htmlFor="buscar-peticion" className="sr-only">
            Buscar por nombre, tema o contacto
          </label>
          <input
            id="buscar-peticion"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Buscar por nombre, motivo de oración o teléfono…"
            className="w-full bg-transparent text-sm text-night outline-none placeholder:text-muted-foreground"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange("")}
              aria-label="Limpiar búsqueda"
              className="cursor-pointer rounded-full p-1 text-muted-foreground hover:bg-sage"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        <label className="sr-only" htmlFor="filtro-estado-peticion">
          Filtrar por estado
        </label>
        <select
          id="filtro-estado-peticion"
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value as "all" | PrayerStatus)}
          className="h-10 rounded-lg border border-input bg-[#FAF8F5] px-3 text-sm text-night"
        >
          <option value="all">Todos los estados</option>
          <option value="new">Nueva</option>
          <option value="assigned">Asignada</option>
          <option value="in_progress">En seguimiento</option>
          <option value="closed">Cerrada</option>
        </select>

        <label className="sr-only" htmlFor="filtro-responsable-peticion">
          Filtrar por responsable
        </label>
        <select
          id="filtro-responsable-peticion"
          value={assigneeFilter}
          onChange={(e) => onAssigneeFilterChange(e.target.value)}
          className="h-10 rounded-lg border border-input bg-[#FAF8F5] px-3 text-sm text-night"
        >
          <option value="all">Todos los responsables</option>
          <option value="unassigned">Sin asignar</option>
          {team.map((member) => (
            <option key={member.id} value={member.id}>
              {member.name} ({member.role === "admin" ? "Admin" : "Intercesor"})
            </option>
          ))}
        </select>

        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              onQueryChange("");
              onStatusFilterChange("all");
              onAssigneeFilterChange("all");
            }}
            className="h-10 cursor-pointer rounded-lg border border-input px-3.5 text-sm text-muted-foreground hover:bg-sage"
          >
            Limpiar
          </button>
        )}

        <span className="ml-auto text-xs font-medium text-muted-foreground">
          Mostrando {visibleCount} de {counts.total}
        </span>
      </div>
    </div>
  );
}
