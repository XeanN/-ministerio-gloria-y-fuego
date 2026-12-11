// Formulario inline para registrar asistentes, primeras visitas o servidores en una actividad.
// Consume: types.ts. Usado por: EventRosterCard.tsx.

"use client";

import { useState } from "react";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SERVICE_AREAS, type ParticipantRoleType } from "./types";

type ParticipantAddFormProps = {
  isPending: boolean;
  onAdd: (payload: {
    name: string;
    phone: string;
    roleType: ParticipantRoleType;
    serviceArea?: string;
    confirmed: boolean;
    notes: string;
  }) => Promise<boolean>;
};

export function ParticipantAddForm({ isPending, onAdd }: ParticipantAddFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [roleType, setRoleType] = useState<ParticipantRoleType>("asistente");
  const [serviceArea, setServiceArea] = useState<string>("Acogida");
  const [confirmed, setConfirmed] = useState(false);
  const [notes, setNotes] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const ok = await onAdd({
      name,
      phone,
      roleType,
      serviceArea: roleType === "servidor" ? serviceArea : undefined,
      confirmed,
      notes,
    });
    if (ok) {
      setName("");
      setPhone("");
      setNotes("");
      setConfirmed(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-3 rounded-xl bg-ivory/70 p-4 sm:grid-cols-2 lg:grid-cols-5">
      <label className="space-y-1 text-xs font-medium text-night">
        Nombre completo
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          minLength={2}
          maxLength={120}
          placeholder="Ej. María Quispe"
        />
      </label>

      <label className="space-y-1 text-xs font-medium text-night">
        Teléfono (opcional)
        <Input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          maxLength={30}
          placeholder="999 888 777"
        />
      </label>

      <label className="space-y-1 text-xs font-medium text-night">
        Tipo de registro
        <select
          value={roleType}
          onChange={(e) => setRoleType(e.target.value as ParticipantRoleType)}
          className="h-10 w-full rounded-md border border-input bg-[#FAF8F5] px-3 text-sm"
        >
          <option value="asistente">Asistente</option>
          <option value="primera_visita">Primera visita</option>
          <option value="servidor">Servidor asignado</option>
        </select>
      </label>

      {roleType === "servidor" ? (
        <label className="space-y-1 text-xs font-medium text-night">
          Área de servicio
          <select
            value={serviceArea}
            onChange={(e) => setServiceArea(e.target.value)}
            className="h-10 w-full rounded-md border border-input bg-[#FAF8F5] px-3 text-sm"
          >
            {SERVICE_AREAS.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <label className="space-y-1 text-xs font-medium text-night">
          Nota breve (opcional)
          <Input
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            maxLength={300}
            placeholder="Ej. Viene en familia"
          />
        </label>
      )}

      <div className="flex flex-col justify-end gap-2">
        <label className="inline-flex items-center gap-2 text-xs text-night">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
            className="accent-calm"
          />
          Confirmado
        </label>
        <Button type="submit" size="sm" disabled={isPending} className="w-full">
          <UserPlus className="mr-1.5 size-3.5" aria-hidden />
          Agregar
        </Button>
      </div>
    </form>
  );
}
