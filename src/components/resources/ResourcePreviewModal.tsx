"use client";
// Modal de vista previa con guía de aplicación paso a paso.
// Consumido por: ResourcesCatalog. Muestra detalles del CatalogCard seleccionado.

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Download, Sparkles, X } from "lucide-react";
import { type CatalogCard } from "./resources-data";
import { isRemoteImage } from "@/lib/media/r2-public-url";

type Props = {
  item: CatalogCard;
  onClose: () => void;
};

export function ResourcePreviewModal({ item, onClose }: Props) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B365D]/55 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#FAF8F5]/50 bg-[#FAF8F5] shadow-[0_25px_60px_-15px_rgba(27,54,93,0.38)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/8] bg-[#1B365D]">
          <Image src={item.coverImage} unoptimized={isRemoteImage(item.coverImage)} alt={item.title} fill sizes="576px" className="object-cover" />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-[#1B365D]/85 via-[#1B365D]/20 to-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar vista previa"
            className="absolute top-4 right-4 flex size-11 cursor-pointer items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#1B365D] shadow-md transition hover:bg-[#FAF8F5]"
          >
            <X className="size-5" />
          </button>
          <div className="absolute right-6 bottom-4 left-6 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#C88A36] px-3 py-1 text-xs font-semibold text-[#FAF8F5]">
              {item.category}
            </span>
            <span className="rounded-full bg-[#FAF8F5]/20 px-3 py-1 text-xs font-medium text-[#FAF8F5] backdrop-blur-md">
              {item.format}
            </span>
            <span className="rounded-full bg-[#1B365D]/70 px-3 py-1 text-xs font-medium text-[#FAF8F5] backdrop-blur-md">
              {item.audienceTag}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <h3 id="preview-title" className="font-serif text-2xl font-semibold text-[#1F2421]">
            {item.title}
          </h3>
          <p className="mt-3 text-sm leading-7 text-[#525B56]">{item.previewText}</p>

          <div className="mt-5 rounded-2xl bg-[#F2EFE9] p-4 sm:p-5">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#4A6B5D] uppercase">
              <Sparkles className="size-4 text-[#C88A36]" aria-hidden />
              Guía breve de aplicación
            </p>
            <ol className="mt-3 space-y-2.5">
              {item.applicationGuide.map((step, idx) => (
                <li key={step} className="flex items-start gap-2.5 text-sm leading-6 text-[#1F2421]">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#1B365D] text-[11px] font-bold text-[#FAF8F5]">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              href={item.bibleHref}
              onClick={onClose}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#4A6B5D]/25 bg-[#EEF3F0] px-5 text-sm font-semibold text-[#385448] transition hover:bg-[#4A6B5D] hover:text-[#FAF8F5]"
            >
              <BookOpen className="size-4" aria-hidden />
              {item.bibleLabel}
            </Link>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-[#1B365D]/15 px-5 text-sm font-semibold text-[#525B56] transition hover:bg-[#F2EFE9]"
              >
                Cerrar
              </button>
              <Link
                href={item.href}
                onClick={onClose}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#4A6B5D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#385448]"
              >
                {item.format === "PDF" ? (
                  <Download className="size-4" aria-hidden />
                ) : (
                  <BookOpen className="size-4" aria-hidden />
                )}
                Ir al recurso
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
