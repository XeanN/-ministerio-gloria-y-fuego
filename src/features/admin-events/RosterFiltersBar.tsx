// Barra de búsqueda y filtro por rol (asistente, primera visita, servidor) en el módulo de asistencia.
// Consume: types.ts. Usado por: EventsRosterSection.tsx.

"use client";

import { Search, X } from "lucide-react";
import type { EventRosterSummary, ParticipantRoleType } from "./types";

type RosterFiltersBarProps = {
  query: string;
  onQueryChange: (value: string) => void;
  roleFilter: "all" | ParticipantRoleType;
  onRoleFilterChange: (value: "all" | ParticipantRoleType) => void;
  totals: EventRosterSummary;
};

export function RosterFiltersBar({
  query,
  onQueryChange,
  roleFilter,
  onRoleFilterChange,
  totals,
}: RosterFiltersBarProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Asistentes", value: totals.asistentes, role: "asistente" as const },
          { label: "Primeras visitas", value: totals.primerasVisitas, role: "primera_visita" as const },
          { label: "Servidores asignados", value: totals.servidores, role: "servidor" as const },
          { label: "Asistencia confirmada", value: totals.confirmados, role: "all" as const },
        ].map((stat) => (
          <button
            key={stat.label}
            type="button"
            onClick={() => onRoleFilterChange(stat.role)}
            className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
              roleFilter === stat.role && stat.role !== "all"
                ? "border-calm bg-sage/60"
                : "border-[#E2DDD3] bg-[#FAF8F5] hover:border-calm/40"
            }`}
          >
            <p className="text-xs font-medium text-muted-foreground">{stat.label}</p>
            <p className="mt-1 font-serif text-2xl font-semibold text-night">{stat.value}</p>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#E2DDD3] bg-[#FAF8F5] shadow-warm p-4">
        <div className="flex min-h-10 flex-1 items-center gap-2 rounded-lg border border-input bg-[#FAF8F5] px-3 sm:min-w-60">
          <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          <label htmlFor="buscar-asistencia" className="sr-only">
            Buscar persona o área de servicio
          </label>
          <input
            id="buscar-asistencia"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Buscar asistente, visitante, servidor o área…"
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

        <label className="sr-only" htmlFor="filtro-tipo-participante">
          Filtrar por tipo de participación
        </label>
        <select
          id="filtro-tipo-participante"
          value={roleFilter}
          onChange={(e) => onRoleFilterChange(e.target.value as "all" | ParticipantRoleType)}
          className="h-10 rounded-lg border border-input bg-[#FAF8F5] px-3 text-sm text-night"
        >
          <option value="all">Todos los tipos</option>
          <option value="asistente">Asistentes</option>
          <option value="primera_visita">Primeras visitas</option>
          <option value="servidor">Servidores</option>
        </select>

        {(query || roleFilter !== "all") && (
          <button
            type="button"
            onClick={() => {
              onQueryChange("");
              onRoleFilterChange("all");
            }}
            className="h-10 cursor-pointer rounded-lg border border-input px-3.5 text-sm text-muted-foreground hover:bg-sage"
          >
            Limpiar
          </button>
        )}
      </div>
    </div>
  );
}
