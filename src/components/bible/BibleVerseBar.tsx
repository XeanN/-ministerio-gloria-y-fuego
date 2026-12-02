"use client";
// Barra flotante inferior con acciones sobre versículos seleccionados: resaltar, copiar y compartir.
// Consumido por: BibleReader. Se renderiza solo cuando hay versículos seleccionados.

import { Check, Copy, Eraser, Share2, X } from "lucide-react";
import type { BibleBookIndex } from "@/data/biblia-index";
import type { HighlightColor } from "./bible-types";
import { formatVerseSelection } from "./bible-utils";

type Props = {
  selectedVerses: number[];
  currentBookMeta: BibleBookIndex;
  chapter: number;
  formattedSharePayload: string;
  whatsappShareUrl: string;
  copiedNotice: boolean;
  onCopy: () => void;
  onHighlight: (color: HighlightColor | null) => void;
  onClear: () => void;
};

export function BibleVerseBar({
  selectedVerses,
  currentBookMeta,
  chapter,
  formattedSharePayload,
  whatsappShareUrl,
  copiedNotice,
  onCopy,
  onHighlight,
  onClear,
}: Props) {
  if (selectedVerses.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="Acciones para versículos seleccionados"
      className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-2xl -translate-x-1/2 rounded-3xl border border-[#FAF8F5]/25 bg-[#1B365D]/95 p-3 text-[#FAF8F5] shadow-[0_20px_50px_-10px_rgba(20,27,36,0.55)] backdrop-blur-md sm:rounded-full sm:px-5 sm:py-2.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        {/* Referencia + colores de resaltado */}
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[#FAF8F5]/12 px-3 py-1 text-xs font-semibold text-[#C88A36]">
            {currentBookMeta.abbrev} {chapter}:{formatVerseSelection(selectedVerses)}
          </span>

          <div className="flex items-center gap-1.5" role="group" aria-label="Resaltar con color">
            <button
              type="button"
              title="Amarillo Luz"
              aria-label="Resaltar con Amarillo Luz"
              onClick={() => onHighlight("light-yellow")}
              className="size-7 cursor-pointer rounded-full border-2 border-[#FAF8F5]/60 bg-[#FEF08A] transition hover:scale-110"
            />
            <button
              type="button"
              title="Verde Paz"
              aria-label="Resaltar con Verde Paz"
              onClick={() => onHighlight("peace-green")}
              className="size-7 cursor-pointer rounded-full border-2 border-[#FAF8F5]/60 bg-[#C7E6D5] transition hover:scale-110"
            />
            <button
              type="button"
              title="Azul Cielo"
              aria-label="Resaltar con Azul Cielo"
              onClick={() => onHighlight("sky-blue")}
              className="size-7 cursor-pointer rounded-full border-2 border-[#FAF8F5]/60 bg-[#C7DCF0] transition hover:scale-110"
            />
            <button
              type="button"
              title="Quitar resaltado"
              aria-label="Quitar resaltado"
              onClick={() => onHighlight(null)}
              className="flex size-7 cursor-pointer items-center justify-center rounded-full border-2 border-[#FAF8F5]/30 bg-[#FAF8F5]/12 transition hover:scale-110"
            >
              <Eraser className="size-3.5" />
            </button>
          </div>
        </div>

        {/* Copiar, compartir y cerrar */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onCopy}
            disabled={!formattedSharePayload}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#FAF8F5]/12 px-3.5 text-xs font-semibold transition hover:bg-[#FAF8F5]/20 disabled:opacity-50"
          >
            {copiedNotice ? (
              <Check className="size-4 text-[#C88A36]" aria-hidden />
            ) : (
              <Copy className="size-4" aria-hidden />
            )}
            {copiedNotice ? "Copiado" : "Copiar"}
          </button>
          <a
            href={whatsappShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#4A6B5D] px-3.5 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#385448]"
          >
            <Share2 className="size-4" aria-hidden />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={onClear}
            aria-label="Deseleccionar versículos"
            className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-[#FAF8F5]/12 text-xs font-semibold transition hover:bg-[#FAF8F5]/20"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
