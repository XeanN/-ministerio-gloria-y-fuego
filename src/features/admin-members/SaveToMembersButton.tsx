// Botón discreto "Guardar en Miembros" para peticiones y participantes de actividades; evita duplicados.
// Consume: actions.ts y types.ts. Usado por: admin-prayer/PrayerCard.tsx y admin-events/EventRosterCard.tsx.

"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Check, UserPlus } from "lucide-react";
import { quickSaveMemberAction } from "./actions";
import { memberSearchHref, type SpiritualStage } from "./types";

export function SaveToMembersButton({
  fullName,
  phone,
  stage,
  source,
  sourceId,
}: {
  fullName: string | null;
  phone: string | null;
  stage: SpiritualStage;
  source: "peticion" | "actividad";
  sourceId: string;
}) {
  const [status, setStatus] = useState<{ tone: "ok" | "error"; text: string; memberName?: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  // Las peticiones anónimas no tienen datos para crear una ficha.
  if (!fullName?.trim()) return null;
  const name = fullName.trim();

  function handleClick() {
    setStatus(null);
    startTransition(async () => {
      const res = await quickSaveMemberAction({ fullName: name, phone, stage, source, sourceId });
      if (!res.ok) setStatus({ tone: "error", text: res.error });
      else setStatus({ tone: "ok", text: res.created ? "Guardado en Miembros" : `Ya está en Miembros (${res.fullName})`, memberName: res.fullName });
    });
  }

  if (status?.tone === "ok") {
    return (
      <Link
        role="status"
        href={memberSearchHref(status.memberName ?? name)}
        title="Abrir su ficha en Miembros"
        className="inline-flex min-h-9 items-center gap-1 rounded-full bg-[#EEF3F0] px-3 text-xs font-semibold text-[#385448] underline-offset-2 transition hover:bg-[#4A6B5D] hover:text-[#FAF8F5] hover:underline"
      >
        <Check className="size-3.5" aria-hidden /> {status.text}
      </Link>
    );
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        aria-label={`Guardar a ${name} en el directorio de Miembros`}
        className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#1B365D]/15 bg-[#FAF8F5] px-3 text-xs font-semibold text-muted-foreground transition hover:border-[#4A6B5D]/40 hover:text-night disabled:opacity-60"
      >
        <UserPlus className="size-3.5" aria-hidden />
        {isPending ? "Guardando…" : "Guardar en Miembros"}
      </button>
      {status?.tone === "error" && <span role="alert" className="text-xs font-medium text-red-700">{status.text}</span>}
    </span>
  );
}
