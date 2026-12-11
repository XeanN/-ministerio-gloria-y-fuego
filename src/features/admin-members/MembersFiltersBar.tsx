// Contadores por etapa espiritual, alertas de cumpleaños y filtros de búsqueda del directorio.
// Consume: types.ts. Usado por: MembersCRM.tsx.

"use client";

import { Cake, Search, X } from "lucide-react";
import {
  MINISTRY_GROUPS,
  SPIRITUAL_STAGES,
  STAGE_META,
  type ActiveFilter,
  type BirthdayAlert,
  type MemberCounts,
  type SpiritualStage,
} from "./types";

export type BaptismFilter = "all" | "yes" | "no";

type MembersFiltersBarProps = {
  counts: MemberCounts;
  birthdaysThisMonth: BirthdayAlert[];
  birthdaysThisWeek: BirthdayAlert[];
  query: string;
  onQueryChange: (value: string) => void;
  stageFilter: "all" | SpiritualStage;
  onStageFilterChange: (value: "all" | SpiritualStage) => void;
  groupFilter: string;
  onGroupFilterChange: (value: string) => void;
  baptismFilter: BaptismFilter;
  onBaptismFilterChange: (value: BaptismFilter) => void;
  activeFilter: ActiveFilter;
  onActiveFilterChange: (value: ActiveFilter) => void;
  visibleCount: number;
};

function whenLabel(daysUntil: number): string {
  if (daysUntil === 0) return "hoy";
  if (daysUntil === 1) return "mañana";
  return `en ${daysUntil} días`;
}

export function MembersFiltersBar(props: MembersFiltersBarProps) {
  const { counts, birthdaysThisMonth, birthdaysThisWeek, query, stageFilter, groupFilter, baptismFilter } = props;
  const hasFilters = Boolean(query.trim()) || stageFilter !== "all" || groupFilter !== "all" || baptismFilter !== "all";
  const selectClass = "h-10 rounded-lg border border-input bg-[#FAF8F5] px-3 text-sm text-night";

  return (
    <div className="space-y-4">
      {/* Contadores por etapa espiritual: también funcionan como filtro rápido */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {[{ key: "all" as const, label: "Total", value: counts.total }, ...SPIRITUAL_STAGES.map((stage) => ({
          key: stage, label: STAGE_META[stage].label, value: counts[stage],
        }))].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => props.onStageFilterChange(item.key)}
            className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
              stageFilter === item.key ? "border-calm bg-sage/60" : "border-[#E2DDD3] bg-[#FAF8F5] hover:border-calm/40"
            }`}
          >
            <p className="text-xs font-medium text-muted-foreground">{item.label}</p>
            <p className="mt-1 font-serif text-2xl font-semibold text-night">{item.value}</p>
          </button>
        ))}
      </div>

      {/* Alertas de cumpleaños */}
      {(birthdaysThisWeek.length > 0 || birthdaysThisMonth.length > 0) && (
        <div className="grid gap-3 md:grid-cols-2">
          {birthdaysThisWeek.length > 0 && (
            <div className="rounded-2xl border border-gold/40 bg-[#FBF6EC] p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-night">
                <Cake className="size-4 text-gold" aria-hidden /> Cumpleaños en los próximos 7 días
              </p>
              <ul className="mt-2 space-y-1 text-sm text-night/85">
                {birthdaysThisWeek.map((b) => (
                  <li key={b.id}>
                    <span className="font-medium">{b.fullName}</span>
                    <span className="text-muted-foreground"> · {whenLabel(b.daysUntil)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {birthdaysThisMonth.length > 0 && (
            <div className="rounded-2xl border border-[#E2DDD3] bg-[#FAF8F5] shadow-warm p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-night">
                <Cake className="size-4 text-calm" aria-hidden /> Cumpleaños de este mes ({birthdaysThisMonth.length})
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {birthdaysThisMonth.map((b) => `${b.fullName} (${b.day})`).join(" · ")}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Buscador y filtros */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#E2DDD3] bg-[#FAF8F5] shadow-warm p-4">
        <div className="flex min-h-10 flex-1 items-center gap-2 rounded-lg border border-input bg-[#FAF8F5] px-3 sm:min-w-64">
          <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          <label htmlFor="buscar-miembro" className="sr-only">Buscar por nombre, distrito o teléfono</label>
          <input
            id="buscar-miembro"
            value={query}
            onChange={(e) => props.onQueryChange(e.target.value)}
            placeholder="Buscar por nombre, distrito o teléfono…"
            className="w-full bg-transparent text-sm text-night outline-none placeholder:text-muted-foreground"
          />
          {query && (
            <button type="button" onClick={() => props.onQueryChange("")} aria-label="Limpiar búsqueda" className="cursor-pointer rounded-full p-1 text-muted-foreground hover:bg-sage">
              <X className="size-3.5" />
            </button>
          )}
        </div>

        <label className="sr-only" htmlFor="filtro-etapa">Filtrar por etapa espiritual</label>
        <select id="filtro-etapa" value={stageFilter} onChange={(e) => props.onStageFilterChange(e.target.value as "all" | SpiritualStage)} className={selectClass}>
          <option value="all">Todas las etapas</option>
          {SPIRITUAL_STAGES.map((stage) => <option key={stage} value={stage}>{STAGE_META[stage].label}</option>)}
        </select>

        <label className="sr-only" htmlFor="filtro-grupo">Filtrar por grupo ministerial</label>
        <select id="filtro-grupo" value={groupFilter} onChange={(e) => props.onGroupFilterChange(e.target.value)} className={selectClass}>
          <option value="all">Todos los grupos</option>
          {MINISTRY_GROUPS.map((group) => <option key={group} value={group}>{group}</option>)}
        </select>

        <label className="sr-only" htmlFor="filtro-activo">Filtrar por estado de la ficha</label>
        <select id="filtro-activo" value={props.activeFilter} onChange={(e) => props.onActiveFilterChange(e.target.value as ActiveFilter)} className={selectClass}>
          <option value="active">Fichas activas</option>
          <option value="inactive">Fichas inactivas</option>
          <option value="all">Activas e inactivas</option>
        </select>

        <label className="sr-only" htmlFor="filtro-bautismo">Filtrar por bautismo</label>
        <select id="filtro-bautismo" value={baptismFilter} onChange={(e) => props.onBaptismFilterChange(e.target.value as BaptismFilter)} className={selectClass}>
          <option value="all">Bautizados y no bautizados</option>
          <option value="yes">Bautizados</option>
          <option value="no">Sin bautizar</option>
        </select>

        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              props.onQueryChange("");
              props.onStageFilterChange("all");
              props.onGroupFilterChange("all");
              props.onBaptismFilterChange("all");
            }}
            className="h-10 cursor-pointer rounded-lg border border-input px-3.5 text-sm text-muted-foreground hover:bg-sage"
          >
            Limpiar
          </button>
        )}

        <span className="ml-auto text-xs font-medium text-muted-foreground">
          Mostrando {props.visibleCount} de {counts.total}
        </span>
      </div>
    </div>
  );
}
