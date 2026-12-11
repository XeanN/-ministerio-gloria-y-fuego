// Orquestador del módulo de asistencia, primeras visitas y servidores en /admin/actividades.
// Consume: types.ts, RosterFiltersBar.tsx, EventRosterCard.tsx. Usado por: app/admin/(panel)/actividades/page.tsx.

"use client";

import { useMemo, useState } from "react";
import { EventRosterCard } from "./EventRosterCard";
import { RosterFiltersBar } from "./RosterFiltersBar";
import {
  summarizeParticipants,
  type EventWithRoster,
  type ParticipantRoleType,
} from "./types";

export function EventsRosterSection({ events }: { events: EventWithRoster[] }) {
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | ParticipantRoleType>("all");

  const totals = useMemo(() => {
    const allParticipants = events.flatMap((e) => e.participants);
    return summarizeParticipants(allParticipants);
  }, [events]);

  return (
    <section aria-labelledby="asistencia-servidores-titulo" className="mx-auto mt-10 max-w-6xl space-y-6">
      <div>
        <p className="text-sm font-medium text-calm">Coordinación operativa</p>
        <h2 id="asistencia-servidores-titulo" className="mt-1 font-serif text-2xl font-semibold text-night">
          Asistencia, primeras visitas y servidores por actividad
        </h2>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Registra quiénes asistirán, quiénes nos visitan por primera vez y qué servidores apoyarán en cada área.
        </p>
      </div>

      {events.length > 0 ? (
        <>
          <RosterFiltersBar
            query={query}
            onQueryChange={setQuery}
            roleFilter={roleFilter}
            onRoleFilterChange={setRoleFilter}
            totals={totals}
          />

          <div className="space-y-4">
            {events.map((ev, index) => (
              <EventRosterCard
                key={ev.id}
                event={ev}
                roleFilter={roleFilter}
                query={query}
                defaultOpen={index === 0}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-calm/30 bg-[#FAF8F5] p-8 text-center text-sm text-muted-foreground">
          Crea primero una actividad arriba para empezar a registrar asistentes, primeras visitas y servidores.
        </div>
      )}
    </section>
  );
}
