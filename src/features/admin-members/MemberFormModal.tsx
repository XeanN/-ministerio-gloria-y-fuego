// Modal accesible (<dialog> nativo) para crear o editar una ficha de miembro o visitante.
// Consume: types.ts, actions.ts y componentes ui. Usado por: MembersCRM.tsx.

"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { saveMemberAction } from "./actions";
import {
  MINISTRY_GROUPS,
  SPIRITUAL_STAGES,
  STAGE_META,
  type MemberFormInput,
  type MemberItem,
  type SpiritualStage,
} from "./types";

function toFormInput(member: MemberItem | null): MemberFormInput {
  return {
    id: member?.id,
    fullName: member?.fullName ?? "",
    phone: member?.phone ?? "",
    email: member?.email ?? "",
    district: member?.district ?? "",
    birthDate: member?.birthDate ?? "",
    spiritualStage: member?.spiritualStage ?? "primera_visita",
    baptized: member?.baptized ?? false,
    ministryGroup: member?.ministryGroup ?? "General",
    familyNotes: member?.familyNotes ?? "",
    pastoralNotes: member?.pastoralNotes ?? "",
  };
}

export function MemberFormModal({
  open,
  member,
  onClose,
  onSaved,
}: {
  open: boolean;
  /** null = ficha nueva. */
  member: MemberItem | null;
  onClose: () => void;
  onSaved: (item: MemberItem) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState<MemberFormInput>(() => toFormInput(member));
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setForm(toFormInput(member));
      setErrorMsg(null);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, member]);

  const set = <K extends keyof MemberFormInput>(key: K, value: MemberFormInput[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    startTransition(async () => {
      const res = await saveMemberAction(form);
      if (!res.ok) {
        setErrorMsg(res.error);
        return;
      }
      onSaved(res.item);
    });
  }

  const ids = (field: string) => `miembro-${field}`;
  const selectClass = "h-9 w-full rounded-md border border-input bg-[#FAF8F5] px-3 text-sm";

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby={ids("titulo")}
      className="m-auto w-[min(640px,calc(100%-2rem))] rounded-2xl border border-[#E2DDD3] bg-[#FAF8F5] shadow-warm p-0 text-night shadow-2xl backdrop:bg-night/50"
    >
      <form onSubmit={handleSubmit} className="max-h-[85vh] space-y-4 overflow-y-auto p-6">
        <div className="flex items-start justify-between gap-3">
          <h2 id={ids("titulo")} className="font-serif text-xl font-semibold">{member ? "Editar ficha" : "Nueva ficha"}</h2>
          <button type="button" onClick={onClose} aria-label="Cerrar" className="cursor-pointer rounded-full p-1.5 text-muted-foreground hover:bg-sage">
            <X className="size-4" />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor={ids("nombre")}>Nombre completo *</Label>
            <Input id={ids("nombre")} required minLength={2} maxLength={120} value={form.fullName} onChange={(e) => set("fullName", e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={ids("telefono")}>Teléfono / WhatsApp</Label>
            <Input id={ids("telefono")} type="tel" inputMode="tel" maxLength={30} placeholder="9XX XXX XXX" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={ids("correo")}>Correo (opcional)</Label>
            <Input id={ids("correo")} type="email" maxLength={160} value={form.email} onChange={(e) => set("email", e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={ids("distrito")}>Distrito</Label>
            <Input id={ids("distrito")} maxLength={80} placeholder="Ej. Rímac" value={form.district} onChange={(e) => set("district", e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={ids("nacimiento")}>Fecha de nacimiento (opcional)</Label>
            <Input id={ids("nacimiento")} type="date" value={form.birthDate} onChange={(e) => set("birthDate", e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={ids("etapa")}>Etapa espiritual</Label>
            <select id={ids("etapa")} value={form.spiritualStage} onChange={(e) => set("spiritualStage", e.target.value as SpiritualStage)} className={selectClass}>
              {SPIRITUAL_STAGES.map((stage) => <option key={stage} value={stage}>{STAGE_META[stage].label}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={ids("grupo")}>Grupo ministerial</Label>
            <select id={ids("grupo")} value={form.ministryGroup} onChange={(e) => set("ministryGroup", e.target.value)} className={selectClass}>
              {MINISTRY_GROUPS.map((group) => <option key={group} value={group}>{group}</option>)}
            </select>
          </div>
          <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium sm:col-span-2">
            <input type="checkbox" checked={form.baptized} onChange={(e) => set("baptized", e.target.checked)} className="size-4 accent-calm" />
            Bautizado/a
          </label>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor={ids("familia")}>Familia / hogar</Label>
            <Textarea id={ids("familia")} rows={2} maxLength={1000} placeholder="Ej. Esposa de Juan Pérez; viene con sus dos hijos" value={form.familyNotes} onChange={(e) => set("familyNotes", e.target.value)} />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor={ids("pastoral")}>Notas pastorales (privadas)</Label>
            <Textarea id={ids("pastoral")} rows={3} maxLength={3000} value={form.pastoralNotes} onChange={(e) => set("pastoralNotes", e.target.value)} />
          </div>
        </div>

        {errorMsg && <p role="alert" className="text-sm font-medium text-red-700">{errorMsg}</p>}

        <div className="flex justify-end gap-2 border-t border-[#E2DDD3] pt-4">
          <Button type="button" variant="outline" onClick={onClose} disabled={isPending}>Cancelar</Button>
          <Button type="submit" disabled={isPending}>{isPending ? "Guardando…" : member ? "Guardar cambios" : "Crear ficha"}</Button>
        </div>
      </form>
    </dialog>
  );
}
