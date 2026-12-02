"use client";
// Modal de selección en 3 pasos: Testamento → Libro → Capítulo.
// Consumido por: BibleReader. Provee la navegación completa del canon bíblico.

import { ArrowLeft, Search, X } from "lucide-react";
import { type BibleBookIndex, type Testament } from "@/data/biblia-index";
import type { SelectorStep, ThemeTokens } from "./bible-types";

type Props = {
  open: boolean;
  onClose: () => void;
  step: SelectorStep;
  onStepChange: (step: SelectorStep) => void;
  testament: Testament;
  onTestamentChange: (t: Testament) => void;
  selectedBook: BibleBookIndex;
  onSelectBook: (book: BibleBookIndex) => void;
  bookFilter: string;
  onBookFilterChange: (value: string) => void;
  filteredBooks: BibleBookIndex[];
  currentBookSlug: string;
  currentChapter: number;
  t: ThemeTokens;
  onNavigate: (slug: string, chapter: number) => void;
};

export function BibleSelectorModal({
  open,
  onClose,
  step,
  onStepChange,
  testament,
  onTestamentChange,
  selectedBook,
  onSelectBook,
  bookFilter,
  onBookFilterChange,
  filteredBooks,
  currentBookSlug,
  currentChapter,
  t,
  onNavigate,
}: Props) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Seleccionar libro y capítulo de la Biblia"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141B24]/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border shadow-[0_25px_60px_-15px_rgba(27,54,93,0.4)] ${t.modalBg} ${t.border} ${t.text}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`flex items-center justify-between gap-3 border-b px-6 py-4 ${t.border}`}>
          <div className="flex items-center gap-2">
            {step === "chapters" && (
              <button
                type="button"
                onClick={() => onStepChange("books")}
                aria-label="Volver a libros"
                className={`flex size-9 cursor-pointer items-center justify-center rounded-full ${t.cardBg}`}
              >
                <ArrowLeft className="size-4" />
              </button>
            )}
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-[#C88A36] uppercase">
                {step === "books"
                  ? "Paso 1 y 2 · Testamento y Libro"
                  : "Paso 3 · Elige el capítulo"}
              </p>
              <h2 className="font-serif text-xl font-semibold">
                {step === "books" ? "Explorar la Biblia RVR1960" : selectedBook.name}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar selector"
            className={`flex size-10 cursor-pointer items-center justify-center rounded-full ${t.cardBg}`}
          >
            <X className="size-5" />
          </button>
        </div>

        {step === "books" ? (
          <div className="flex flex-1 flex-col overflow-hidden p-5 sm:p-6">
            {/* Selector de testamento + buscador de libro */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className={`inline-flex rounded-full p-1 ${t.cardBg}`}>
                <button
                  type="button"
                  onClick={() => { onTestamentChange("AT"); onBookFilterChange(""); }}
                  className={`min-h-10 cursor-pointer rounded-full px-4 text-xs font-semibold transition ${
                    testament === "AT" && !bookFilter ? "bg-[#1B365D] text-[#FAF8F5]" : t.muted
                  }`}
                >
                  Antiguo Testamento (39)
                </button>
                <button
                  type="button"
                  onClick={() => { onTestamentChange("NT"); onBookFilterChange(""); }}
                  className={`min-h-10 cursor-pointer rounded-full px-4 text-xs font-semibold transition ${
                    testament === "NT" && !bookFilter ? "bg-[#1B365D] text-[#FAF8F5]" : t.muted
                  }`}
                >
                  Nuevo Testamento (27)
                </button>
              </div>
              <div
                className={`flex min-h-10 items-center gap-2 rounded-full border px-3.5 ${t.inputBg} ${t.border}`}
              >
                <Search className={`size-4 ${t.muted}`} aria-hidden />
                <input
                  value={bookFilter}
                  onChange={(e) => onBookFilterChange(e.target.value)}
                  placeholder="Buscar libro..."
                  className="w-full bg-transparent text-sm outline-none sm:w-44"
                />
              </div>
            </div>

            {/* Grid de libros */}
            <div className="mt-5 grid flex-1 grid-cols-2 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-3">
              {filteredBooks.map((item) => {
                const isCurrent = item.slug === currentBookSlug;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectBook(item);
                      onStepChange("chapters");
                    }}
                    className={`flex min-h-12 cursor-pointer items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition ${
                      isCurrent
                        ? "border-[#C88A36] bg-[#C88A36]/15 font-semibold"
                        : `${t.cardBg} ${t.border} hover:border-[#4A6B5D]`
                    }`}
                  >
                    <span className="truncate text-sm font-medium">{item.name}</span>
                    <span className={`ml-2 shrink-0 text-[11px] ${t.muted}`}>
                      {item.chaptersCount}
                    </span>
                  </button>
                );
              })}
              {filteredBooks.length === 0 && (
                <p className={`col-span-full py-8 text-center text-sm ${t.muted}`}>
                  No encontramos ningún libro con &ldquo;{bookFilter}&rdquo;.
                </p>
              )}
            </div>
          </div>
        ) : (
          /* Grid de capítulos */
          <div className="flex-1 overflow-y-auto p-5 sm:p-6">
            <div className="grid grid-cols-5 gap-2.5 sm:grid-cols-8">
              {Array.from({ length: selectedBook.chaptersCount }, (_, idx) => idx + 1).map(
                (chNum) => {
                  const active =
                    selectedBook.slug === currentBookSlug && chNum === currentChapter;
                  return (
                    <button
                      key={chNum}
                      type="button"
                      onClick={() => {
                        onNavigate(selectedBook.slug, chNum);
                        onClose();
                      }}
                      className={`flex min-h-11 cursor-pointer items-center justify-center rounded-2xl border text-sm font-semibold transition ${
                        active
                          ? "border-[#1B365D] bg-[#1B365D] text-[#FAF8F5]"
                          : `${t.cardBg} ${t.border} hover:border-[#C88A36]`
                      }`}
                    >
                      {chNum}
                    </button>
                  );
                },
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
