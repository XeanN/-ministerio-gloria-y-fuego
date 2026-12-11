// Tarjeta de asistencia y servidores para una actividad: contadores, confirmaciones y bajas sin recarga.
// Consume: types.ts, actions.ts, ParticipantAddForm.tsx, admin-members/SaveToMembersButton.tsx.
// Usado por: EventsRosterSection.tsx.

"use client";

import { useMemo, useState, useTransition } from "react";
import { CheckCircle2, Circle, MessageCircle, Trash2 } from "lucide-react";
import {
  addEventParticipantAction,
  removeEventParticipantAction,
  toggleEventParticipantConfirmedAction,
} from "./actions";
import { ParticipantAddForm } from "./ParticipantAddForm";
import { SaveToMembersButton } from "@/features/admin-members/SaveToMembersButton";
import type { SpiritualStage } from "@/features/admin-members/types";
import {
  participantWhatsAppHref,
  ROLE_TYPE_META,
  summarizeParticipants,
  type EventParticipantItem,
  type EventWithRoster,
  type ParticipantRoleType,
} from "./types";

// Etapa inicial sugerida al guardar un participante en Miembros (editable luego en la ficha).
const STAGE_BY_ROLE: Record<ParticipantRoleType, SpiritualStage> = {
  primera_visita: "primera_visita",
  asistente: "miembro_activo",
  servidor: "servidor",
};

export function EventRosterCard({
  event,
  roleFilter,
  query,
  defaultOpen,
}: {
  event: EventWithRoster;
  roleFilter: "all" | ParticipantRoleType;
  query: string;
  defaultOpen: boolean;
}) {
  const [participants, setParticipants] = useState<EventParticipantItem[]>(event.participants);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const counts = useMemo(() => summarizeParticipants(participants), [participants]);

  const visibleParticipants = useMemo(() => {
    const q = query.trim().toLowerCase();
    return participants.filter((p) => {
      const matchesRole = roleFilter === "all" || p.roleType === roleFilter;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.phone ?? "").toLowerCase().includes(q) ||
        (p.serviceArea ?? "").toLowerCase().includes(q) ||
        (p.notes ?? "").toLowerCase().includes(q);
      return matchesRole && matchesQuery;
    });
  }, [participants, roleFilter, query]);

  function handleAdd(payload: {
    name: string;
    phone: string;
    roleType: ParticipantRoleType;
    serviceArea?: string;
    confirmed: boolean;
    notes: string;
  }): Promise<boolean> {
    setErrorMsg(null);
    return new Promise((resolve) => {
      startTransition(async () => {
        const res = await addEventParticipantAction({ eventId: event.id, ...payload });
        if (!res.ok) {
          setErrorMsg(res.error);
          resolve(false);
          return;
        }
        setParticipants((prev) => [...prev, res.item]);
        resolve(true);
      });
    });
  }

  function handleToggleConfirmed(item: EventParticipantItem) {
    setErrorMsg(null);
    const nextConfirmed = !item.confirmed;
    setParticipants((prev) =>
      prev.map((p) => (p.id === item.id ? { ...p, confirmed: nextConfirmed } : p)),
    );
    startTransition(async () => {
      const res = await toggleEventParticipantConfirmedAction({ id: item.id, confirmed: nextConfirmed });
      if (!res.ok) {
        setParticipants((prev) =>
          prev.map((p) => (p.id === item.id ? { ...p, confirmed: item.confirmed } : p)),
        );
        setErrorMsg(res.error);
      }
    });
  }

  function handleRemove(id: string) {
    setErrorMsg(null);
    const snapshot = participants;
    setParticipants((prev) => prev.filter((p) => p.id !== id));
    startTransition(async () => {
      const res = await removeEventParticipantAction(id);
      if (!res.ok) {
        setParticipants(snapshot);
        setErrorMsg(res.error);
      }
    });
  }

  return (
    <details open={defaultOpen} className="overflow-hidden rounded-2xl border border-[#E2DDD3] bg-[#FAF8F5] shadow-warm">
      <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-3 px-5 py-4 hover:bg-ivory/60">
        <div>
          <p className="font-semibold text-night">{event.title}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {new Date(event.startsAt).toLocaleString("es-PE", { timeZone: "America/Lima" })}
            {event.location ? ` · ${event.location}` : ""}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full bg-[#EEF3F0] px-3 py-1 text-[#385448]">
            {counts.asistentes} asistentes
          </span>
          <span className="rounded-full bg-[#C88A36]/15 px-3 py-1 text-[#8A5A19]">
            {counts.primerasVisitas} primeras visitas
          </span>
          <span className="rounded-full bg-[#1B365D]/12 px-3 py-1 text-[#1B365D]">
            {counts.servidores} servidores
          </span>
          <span className="rounded-full bg-sage px-3 py-1 text-calm">
            {counts.confirmados}/{counts.total} confirmados
          </span>
        </div>
      </summary>

      <div className="space-y-5 border-t border-[#E2DDD3] p-5">
        <ParticipantAddForm isPending={isPending} onAdd={handleAdd} />

        {errorMsg && <p role="alert" className="text-xs font-medium text-red-700">{errorMsg}</p>}

        {visibleParticipants.length > 0 ? (
          <ul className="divide-y divide-[#E2DDD3] rounded-xl border border-[#E2DDD3]">
            {visibleParticipants.map((p) => {
              const roleMeta = ROLE_TYPE_META[p.roleType];
              const waHref = participantWhatsAppHref(p.phone, event.title);
              return (
                <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium text-night">{p.name}</span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${roleMeta.badgeClass}`}>
                        {roleMeta.label}
                      </span>
                      {p.serviceArea && (
                        <span className="rounded-full bg-ivory px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                          Área: {p.serviceArea}
                        </span>
                      )}
                    </div>
                    {(p.phone || p.notes) && (
                      <p className="text-xs text-muted-foreground">
                        {p.phone ? p.phone : ""}
                        {p.phone && p.notes ? " · " : ""}
                        {p.notes ? p.notes : ""}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {waHref && (
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Escribir por WhatsApp a ${p.name}`}
                        className="inline-flex h-9 items-center gap-1 rounded-full bg-[#EEF3F0] px-3 text-xs font-semibold text-[#385448] hover:bg-[#4A6B5D] hover:text-[#FAF8F5]"
                      >
                        <MessageCircle className="size-3.5" aria-hidden />
                        WhatsApp
                      </a>
                    )}

                    <SaveToMembersButton
                      fullName={p.name}
                      phone={p.phone}
                      stage={STAGE_BY_ROLE[p.roleType]}
                      source="actividad"
                      sourceId={p.id}
                    />

                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => handleToggleConfirmed(p)}
                      className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition ${
                        p.confirmed
                          ? "border-calm/40 bg-sage text-calm"
                          : "border-input bg-[#FAF8F5] text-muted-foreground hover:border-calm/40 hover:text-night"
                      }`}
                    >
                      {p.confirmed ? (
                        <>
                          <CheckCircle2 className="size-3.5" aria-hidden />
                          Confirmada
                        </>
                      ) : (
                        <>
                          <Circle className="size-3.5" aria-hidden />
                          Confirmar
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => handleRemove(p.id)}
                      aria-label={`Quitar a ${p.name}`}
                      className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-input text-muted-foreground transition hover:border-red-300 hover:text-red-700"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-xs text-muted-foreground">
            {participants.length === 0
              ? "Todavía no hay asistentes o servidores registrados en esta actividad."
              : "No hay registros que coincidan con el filtro aplicado."}
          </p>
        )}
      </div>
    </details>
  );
}
