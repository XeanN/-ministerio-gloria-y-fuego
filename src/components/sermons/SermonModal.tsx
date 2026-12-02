"use client";
// Modal reproductor de prédica con guía de estudio y botones de compartir.
// Consumido por: SermonsArchive. Se abre al hacer clic en el botón Play de SermonCard.

import Link from "next/link";
import { ArrowRight, BookOpen, Share2, X } from "lucide-react";
import { getSermonStudyGuide } from "@/lib/content/study-helpers";
import { sermonShareUrl, type SermonListItem } from "./sermons-types";

type Props = {
  sermon: SermonListItem;
  onClose: () => void;
};

export function SermonModal({ sermon, onClose }: Props) {
  if (!sermon.embedUrl) return null;

  const guide = getSermonStudyGuide(sermon);
  const bibleHref = sermon.scripture
    ? `/biblia?ref=${encodeURIComponent(sermon.scripture)}`
    : "/biblia";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sermon-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141B24]/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#FAF8F5]/20 bg-[#1B365D] p-4 text-[#FAF8F5] shadow-[0_25px_60px_-15px_rgba(20,27,36,0.6)] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Encabezado */}
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#C88A36] uppercase">
              {sermon.scripture ?? "Prédica"}
            </p>
            <h3
              id="sermon-modal-title"
              className="mt-1 font-serif text-xl font-semibold sm:text-2xl"
            >
              {sermon.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar reproductor"
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FAF8F5]/12 text-[#FAF8F5] transition hover:bg-[#FAF8F5]/24"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Iframe */}
        <div className="aspect-video overflow-hidden rounded-2xl bg-[#141B24]">
          <iframe
            src={sermon.embedUrl}
            title={sermon.title}
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {/* Guía de estudio */}
        {guide && (
          <div className="mt-4 grid gap-3 rounded-2xl border border-[#FAF8F5]/15 bg-[#FAF8F5]/8 p-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#C88A36] uppercase">
                Puntos clave
              </p>
              <ul className="mt-2 space-y-1.5 text-xs leading-5 text-[#FAF8F5]/90">
                {guide.keyPoints.map((pt) => (
                  <li key={pt}>• {pt}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#C88A36] uppercase">
                Preguntas en familia
              </p>
              <ul className="mt-2 space-y-1.5 text-xs leading-5 text-[#FAF8F5]/90">
                {guide.questions.map((q) => (
                  <li key={q}>• {q}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Acciones */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <Link
              href={bibleHref}
              onClick={onClose}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#FAF8F5]/12 px-4 text-xs font-semibold text-[#FAF8F5] hover:bg-[#FAF8F5]/20"
            >
              <BookOpen className="size-4 text-[#C88A36]" aria-hidden />
              Leer pasaje en /biblia
            </Link>
            <a
              href={sermonShareUrl(sermon)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#4A6B5D] px-4 text-xs font-semibold text-[#FAF8F5] hover:bg-[#385448]"
            >
              <Share2 className="size-4" aria-hidden />
              Compartir por WhatsApp
            </a>
          </div>
          <Link
            href={`/predicas/${sermon.slug}`}
            onClick={onClose}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#C88A36] px-5 text-xs font-semibold text-[#FAF8F5] hover:bg-[#B07628]"
          >
            Ver ficha completa
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
