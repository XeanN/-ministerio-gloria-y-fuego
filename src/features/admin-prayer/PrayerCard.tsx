// Tarjeta individual de petición con asignación (intercessor/admin), WhatsApp e historial de notas.
// Consume: types.ts, actions.ts, PrayerLifecycleButtons.tsx, admin-members/SaveToMembersButton.tsx. Usado por: PrayerCRM.tsx.

"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { MessageCircle, MessageSquarePlus, UserCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { SaveToMembersButton } from "@/features/admin-members/SaveToMembersButton";
import { PrayerLifecycleButtons } from "./PrayerLifecycleButtons";
import {
  addPrayerNoteAction,
  removePrayerAssignmentAction,
  savePrayerTrackingAction,
} from "./actions";
import {
  extractWhatsAppHref,
  PRAYER_STATUS_META,
  type PrayerRequestCRMItem,
  type PrayerStatus,
  type TeamMemberOption,
} from "./types";

export function PrayerCard({
  item,
  team,
  canDelete,
}: {
  item: PrayerRequestCRMItem;
  team: TeamMemberOption[];
  canDelete: boolean;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<PrayerStatus>(item.status);
  const [assignedTo, setAssignedTo] = useState<string>(item.assignedTo ?? "");
  const [noteText, setNoteText] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const statusMeta = PRAYER_STATUS_META[item.status];
  const whatsappHref = extractWhatsAppHref(item.contact, item.name);

  function handleSaveTracking(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    setErrorMsg(null);
    startTransition(async () => {
      const res = await savePrayerTrackingAction({ id: item.id, status, assignedTo });
      if (!res.ok) {
        setErrorMsg(res.error);
        return;
      }
      setFeedback("Seguimiento actualizado.");
      router.refresh();
    });
  }

  function handleRemoveAssignment(userId: string) {
    setFeedback(null);
    setErrorMsg(null);
    startTransition(async () => {
      const res = await removePrayerAssignmentAction({ requestId: item.id, userId });
      if (!res.ok) {
        setErrorMsg(res.error);
        return;
      }
      if (assignedTo === userId) setAssignedTo("");
      router.refresh();
    });
  }

  function handleAddNote(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = noteText.trim();
    if (trimmed.length < 2) {
      setErrorMsg("Escribe una nota breve antes de guardar.");
      return;
    }
    setFeedback(null);
    setErrorMsg(null);
    startTransition(async () => {
      const res = await addPrayerNoteAction({ requestId: item.id, note: trimmed });
      if (!res.ok) {
        setErrorMsg(res.error);
        return;
      }
      setNoteText("");
      setFeedback("Nota pastoral registrada.");
      router.refresh();
    });
  }

  return (
    <li className="rounded-2xl border border-[#E2DDD3] bg-[#FAF8F5] shadow-warm p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">
            Recibida el {new Date(item.createdAt).toLocaleString("es-PE", { timeZone: "America/Lima" })}
          </p>
          <p className="text-sm font-semibold text-night">
            {item.name || "Anónimo"}
            {item.contact ? (
              <span className="ml-2 font-normal text-muted-foreground">· {item.contact}</span>
            ) : null}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#EEF3F0] px-3.5 text-xs font-semibold text-[#385448] transition hover:bg-[#4A6B5D] hover:text-[#FAF8F5]"
            >
              <MessageCircle className="size-3.5" aria-hidden />
              Contactar por WhatsApp
            </a>
          )}
          <SaveToMembersButton
            fullName={item.name}
            phone={item.contact}
            stage="primera_visita"
            source="peticion"
            sourceId={item.id}
          />
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusMeta.badgeClass}`}>
            {statusMeta.label}
          </span>
        </div>
      </div>

      <p className="mt-3 whitespace-pre-wrap rounded-xl bg-ivory/70 p-4 leading-7 text-night">
        {item.request}
      </p>

      {/* Responsables registrados en prayer_assignments */}
      {item.assignments.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
            <UserCheck className="size-3.5 text-calm" aria-hidden />
            Equipo asignado:
          </span>
          {item.assignments.map((assignment) => (
            <span
              key={assignment.userId}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2DDD3] bg-sage/50 px-3 py-1 text-xs font-medium text-night"
            >
              {assignment.name}
              <button
                type="button"
                disabled={isPending}
                onClick={() => handleRemoveAssignment(assignment.userId)}
                aria-label={`Quitar asignación de ${assignment.name}`}
                className="cursor-pointer rounded-full p-0.5 text-muted-foreground hover:bg-[#FAF8F5] hover:text-night"
              >
                <X className="size-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Formulario de estado y asignación */}
      <form
        onSubmit={handleSaveTracking}
        className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#E2DDD3] pt-4"
      >
        <label className="sr-only" htmlFor={`status-${item.id}`}>
          Estado de la petición
        </label>
        <select
          id={`status-${item.id}`}
          value={status}
          onChange={(e) => setStatus(e.target.value as PrayerStatus)}
          className="h-9 rounded-md border border-input bg-[#FAF8F5] px-3 text-sm"
        >
          <option value="new">Nueva</option>
          <option value="assigned">Asignada</option>
          <option value="in_progress">En seguimiento</option>
          <option value="closed">Cerrada</option>
        </select>

        <label className="sr-only" htmlFor={`assignee-${item.id}`}>
          Asignar responsable
        </label>
        <select
          id={`assignee-${item.id}`}
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
          className="h-9 rounded-md border border-input bg-[#FAF8F5] px-3 text-sm"
        >
          <option value="">Sin responsable principal</option>
          {team.map((member) => (
            <option key={member.id} value={member.id}>
              {member.name} ({member.role === "admin" ? "Admin" : "Intercesor"})
            </option>
          ))}
        </select>

        <Button type="submit" size="sm" variant="outline" disabled={isPending}>
          {isPending ? "Guardando…" : "Guardar estado / asignar"}
        </Button>
      </form>

      {errorMsg && <p role="alert" className="mt-3 text-xs font-medium text-red-700">{errorMsg}</p>}
      {feedback && <p role="status" className="mt-3 text-xs font-medium text-calm">{feedback}</p>}

      {/* Historial cronológico de notas pastorales */}
      <details className="mt-4 border-t border-[#E2DDD3] pt-3" open={item.notes.length > 0}>
        <summary className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-calm hover:underline">
          <MessageSquarePlus className="size-3.5" aria-hidden />
          Seguimiento pastoral ({item.notes.length} {item.notes.length === 1 ? "nota" : "notas"})
        </summary>

        <div className="mt-3 space-y-3">
          {item.notes.length > 0 ? (
            <ol className="space-y-2 border-l-2 border-calm/30 pl-4">
              {item.notes.map((n) => (
                <li key={n.id} className="rounded-xl bg-ivory/70 px-3.5 py-2.5 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="font-semibold text-night">{n.authorName}</span>
                    <span>{new Date(n.createdAt).toLocaleString("es-PE", { timeZone: "America/Lima" })}</span>
                  </div>
                  <p className="mt-1 whitespace-pre-wrap text-night/90">{n.note}</p>
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-xs text-muted-foreground">
              Aún no hay notas registradas. Agrega un apunte cuando ores o contactes a la persona.
            </p>
          )}

          <form onSubmit={handleAddNote} className="flex flex-col gap-2 sm:flex-row sm:items-end">
            <label className="flex-1 text-xs font-medium text-night">
              Nueva nota pastoral
              <Textarea
                rows={2}
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Ej. Se oró en la reunión del miércoles / Se envió mensaje de aliento por WhatsApp…"
                maxLength={1500}
                className="mt-1"
              />
            </label>
            <Button type="submit" size="sm" disabled={isPending}>
              Registrar nota
            </Button>
          </form>
        </div>
      </details>

      <PrayerLifecycleButtons id={item.id} archived={Boolean(item.archivedAt)} canDelete={canDelete} />
    </li>
  );
}
