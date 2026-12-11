// Botones discretos para archivar/restaurar una petición (spam, pruebas) y eliminarla definitivamente (solo admin).
// Consume: lifecycle-actions.ts. Usado por: PrayerCard.tsx.

"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Archive, ArchiveRestore, Trash2 } from "lucide-react";
import { deletePrayerAction, setPrayerArchivedAction } from "./lifecycle-actions";

const pill =
  "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60";

export function PrayerLifecycleButtons({ id, archived, canDelete }: { id: string; archived: boolean; canDelete: boolean }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function run(kind: "archive" | "delete") {
    if (kind === "delete" && !window.confirm("¿Eliminar definitivamente esta petición, con sus notas y asignaciones? Esta acción no se puede deshacer.")) return;
    if (kind === "archive" && !archived && !window.confirm("¿Archivar esta petición? Dejará de verse en la bandeja, pero podrás restaurarla.")) return;
    setError(null);
    startTransition(async () => {
      const res = kind === "delete" ? await deletePrayerAction(id) : await setPrayerArchivedAction(id, !archived);
      if (!res.ok) setError(res.error);
      else router.refresh();
    });
  }

  return (
    <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-[#E2DDD3] pt-3">
      {error && <span role="alert" className="mr-auto text-xs font-medium text-red-700">{error}</span>}
      <button type="button" onClick={() => run("archive")} disabled={isPending} className={`${pill} border-[#1B365D]/15 text-[#525B56] hover:bg-[#F2EFE9]`}>
        {archived ? <ArchiveRestore className="size-3.5" aria-hidden /> : <Archive className="size-3.5" aria-hidden />}
        {archived ? "Restaurar a la bandeja" : "Archivar"}
      </button>
      {canDelete && (
        <button type="button" onClick={() => run("delete")} disabled={isPending} className={`${pill} border-red-200 text-red-700 hover:bg-red-50`}>
          <Trash2 className="size-3.5" aria-hidden /> Eliminar
        </button>
      )}
    </div>
  );
}
