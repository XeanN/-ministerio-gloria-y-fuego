"use client";
// Muestra el aviso «creado / actualizado / eliminado» tras una acción del panel y borra la cookie para no repetirlo.
// Consume: lib/admin/notice (tipos) vía props del layout del panel. Sin dependencias externas.

import { useEffect, useState } from "react";
import { CheckCircle2, PencilLine, Trash2, X } from "lucide-react";

type Notice = { id: string; kind: "created" | "updated" | "deleted"; text: string };

const STYLES = {
  created: { icon: CheckCircle2, title: "Creado", tone: "border-[#4A6B5D]/30 bg-[#EEF3F0] text-[#385448]" },
  updated: { icon: PencilLine, title: "Actualizado", tone: "border-[#1B365D]/20 bg-[#E8EEF5] text-[#1B365D]" },
  deleted: { icon: Trash2, title: "Eliminado", tone: "border-[#A85D43]/30 bg-[#F8ECE6] text-[#7A3F2B]" },
} as const;

export function AdminNoticeToast({ notice }: { notice: Notice | null }) {
  const [visible, setVisible] = useState<Notice | null>(null);

  useEffect(() => {
    if (!notice) return;
    setVisible(notice);
    document.cookie = "gf_admin_notice=; path=/admin; max-age=0";
    const timer = window.setTimeout(() => setVisible(null), 5000);
    return () => window.clearTimeout(timer);
  }, [notice?.id]); // eslint-disable-line react-hooks/exhaustive-deps -- solo cambia cuando llega un aviso nuevo

  if (!visible) return null;
  const style = STYLES[visible.kind];
  const Icon = style.icon;
  return (
    <div role="status" aria-live="polite" className="fixed inset-x-4 bottom-4 z-[60] flex justify-center sm:inset-x-auto sm:right-6 sm:bottom-6">
      <div className={`flex w-full max-w-sm items-start gap-3 rounded-2xl border p-4 shadow-warm ${style.tone}`}>
        <Icon className="mt-0.5 size-5 shrink-0" aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{style.title}</p>
          <p className="mt-0.5 text-sm">{visible.text}</p>
        </div>
        <button type="button" onClick={() => setVisible(null)} aria-label="Cerrar aviso" className="-m-2 flex size-11 items-center justify-center rounded-full hover:bg-black/5">
          <X className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
