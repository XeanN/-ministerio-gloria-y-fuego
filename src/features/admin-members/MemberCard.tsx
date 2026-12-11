// Tarjeta de una ficha del directorio: etapa, grupo, bautismo, cumpleaños, WhatsApp, notas privadas
// y acciones de ciclo de vida (desactivar/reactivar y eliminar).
// Consume: types.ts. Usado por: MembersCRM.tsx.

"use client";

import { Archive, ArchiveRestore, Cake, Droplets, MapPin, MessageCircle, Pencil, Trash2 } from "lucide-react";
import { daysUntilBirthday, formatBirthday, memberWhatsAppHref, STAGE_META, type MemberItem } from "./types";

type MemberCardProps = {
  member: MemberItem;
  canDelete: boolean;
  busy: boolean;
  onEdit: (member: MemberItem) => void;
  onToggleActive: (member: MemberItem) => void;
  onDelete: (member: MemberItem) => void;
};

const pillButton =
  "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60";

export function MemberCard({ member, canDelete, busy, onEdit, onToggleActive, onDelete }: MemberCardProps) {
  const stageMeta = STAGE_META[member.spiritualStage];
  const whatsappHref = memberWhatsAppHref(member.phone, member.fullName);
  const daysUntil = member.birthDate ? daysUntilBirthday(member.birthDate) : null;

  return (
    <li className={`rounded-2xl border border-[#1B365D]/10 p-5 shadow-warm ${member.active ? "bg-[#FAF8F5]" : "bg-[#EEF3F0] opacity-80"}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <p className="font-semibold text-night">{member.fullName}</p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            {member.phone && <span>{member.phone}</span>}
            {member.email && <span className="break-all">{member.email}</span>}
            {member.district && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3" aria-hidden /> {member.district}
              </span>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Escribir por WhatsApp a ${member.fullName}`}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#EEF3F0] px-3.5 text-xs font-semibold text-[#385448] transition hover:bg-[#4A6B5D] hover:text-[#FAF8F5]"
            >
              <MessageCircle className="size-3.5" aria-hidden /> WhatsApp
            </a>
          )}
          <button
            type="button"
            onClick={() => onEdit(member)}
            aria-label={`Editar ficha de ${member.fullName}`}
            className={`${pillButton} border-[#1B365D]/15 text-[#1B365D] hover:border-[#4A6B5D]/40 hover:bg-[#EEF3F0]`}
          >
            <Pencil className="size-3.5" aria-hidden /> Editar
          </button>
          <button
            type="button"
            onClick={() => onToggleActive(member)}
            disabled={busy}
            aria-label={`${member.active ? "Desactivar" : "Reactivar"} ficha de ${member.fullName}`}
            className={`${pillButton} border-[#1B365D]/15 text-[#525B56] hover:bg-[#F2EFE9]`}
          >
            {member.active ? <Archive className="size-3.5" aria-hidden /> : <ArchiveRestore className="size-3.5" aria-hidden />}
            {member.active ? "Desactivar" : "Reactivar"}
          </button>
          {canDelete && (
            <button
              type="button"
              onClick={() => onDelete(member)}
              disabled={busy}
              aria-label={`Eliminar definitivamente la ficha de ${member.fullName}`}
              className={`${pillButton} border-red-200 text-red-700 hover:bg-red-50`}
            >
              <Trash2 className="size-3.5" aria-hidden /> Eliminar
            </button>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
        {!member.active && <span className="rounded-full bg-[#525B56]/12 px-2.5 py-0.5 text-[#525B56]">Inactiva</span>}
        <span className={`rounded-full px-2.5 py-0.5 ${stageMeta.badgeClass}`}>{stageMeta.label}</span>
        <span className="rounded-full bg-[#F2EFE9] px-2.5 py-0.5 text-muted-foreground">Grupo: {member.ministryGroup}</span>
        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 ${member.baptized ? "bg-sage text-calm-dark" : "bg-[#F2EFE9] text-muted-foreground"}`}>
          <Droplets className="size-3" aria-hidden /> {member.baptized ? "Bautizado/a" : "Sin bautizar"}
        </span>
        {member.birthDate && (
          <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 ${daysUntil !== null && daysUntil <= 6 ? "bg-[#C88A36]/15 text-[#8A5A19]" : "bg-[#F2EFE9] text-muted-foreground"}`}>
            <Cake className="size-3" aria-hidden /> {formatBirthday(member.birthDate)}
            {daysUntil === 0 ? " · ¡hoy!" : ""}
          </span>
        )}
      </div>

      {(member.familyNotes || member.pastoralNotes) && (
        <details className="mt-3 border-t border-[#E2DDD3] pt-3">
          <summary className="cursor-pointer text-xs font-semibold text-calm hover:underline">Notas de familia y pastorales</summary>
          <div className="mt-2 space-y-2 text-sm">
            {member.familyNotes && (
              <p className="whitespace-pre-wrap rounded-xl bg-[#F2EFE9]/70 px-3.5 py-2.5 text-night/90">
                <span className="block text-xs font-semibold text-muted-foreground">Familia / hogar</span>
                {member.familyNotes}
              </p>
            )}
            {member.pastoralNotes && (
              <p className="whitespace-pre-wrap rounded-xl bg-[#F2EFE9]/70 px-3.5 py-2.5 text-night/90">
                <span className="block text-xs font-semibold text-muted-foreground">Notas pastorales (privadas)</span>
                {member.pastoralNotes}
              </p>
            )}
          </div>
        </details>
      )}
    </li>
  );
}
