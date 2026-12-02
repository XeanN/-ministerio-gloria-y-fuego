"use client";
// Barra de control superior fija: selector de libro/capítulo, buscador y controles de tipografía.
// Consumido por: BibleReader. Provee la barra sticky de navegación e interfaz de ajuste visual.

import { BookOpen, ChevronDown, Moon, Search, Sun, Type, X } from "lucide-react";
import type { ReadingFont, ReadingTheme, ThemeTokens } from "./bible-types";
import type { BibleBookIndex } from "@/data/biblia-index";

type Props = {
  currentBookMeta: BibleBookIndex;
  chapter: number;
  theme: ReadingTheme;
  font: ReadingFont;
  t: ThemeTokens;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onSearchClear: () => void;
  onOpenSelector: () => void;
  onFontSizeDecrease: () => void;
  onFontSizeIncrease: () => void;
  onFontToggle: () => void;
  onThemeChange: (theme: ReadingTheme) => void;
};

export function BibleControlBar({
  currentBookMeta,
  chapter,
  theme,
  font,
  t,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onSearchClear,
  onOpenSelector,
  onFontSizeDecrease,
  onFontSizeIncrease,
  onFontToggle,
  onThemeChange,
}: Props) {
  return (
    <div
      className={`sticky top-[4.5rem] z-30 border-b backdrop-blur-md transition-colors duration-300 ${t.barBg} ${t.border}`}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Selector de libro y capítulo */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSelector}
            className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold shadow-sm transition ${t.pillBg} ${t.pillText} ${t.border}`}
          >
            <BookOpen className="size-4 text-[#C88A36]" aria-hidden />
            <span>
              {currentBookMeta.name} {chapter}
            </span>
            <ChevronDown className="size-4 opacity-70" aria-hidden />
          </button>
          <span
            className={`hidden rounded-full px-3 py-1 text-xs font-semibold sm:inline-flex ${t.cardBg} ${t.muted}`}
          >
            RVR1960
          </span>
        </div>

        {/* Buscador inteligente */}
        <form
          onSubmit={onSearchSubmit}
          className="order-3 flex w-full items-center gap-1.5 lg:order-2 lg:max-w-md"
        >
          <div
            className={`flex min-h-10 flex-1 items-center gap-2 rounded-full border px-3.5 ${t.inputBg} ${t.border}`}
          >
            <Search className={`size-4 shrink-0 ${t.muted}`} aria-hidden />
            <label htmlFor="biblia-busqueda" className="sr-only">
              Buscar cita bíblica o palabra clave
            </label>
            <input
              id="biblia-busqueda"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Ir a cita (Juan 3:16) o palabra..."
              className={`min-w-0 flex-1 bg-transparent text-xs outline-none sm:text-sm ${t.text}`}
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Limpiar búsqueda"
                onClick={onSearchClear}
                className={`cursor-pointer p-1 ${t.muted}`}
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="min-h-10 cursor-pointer rounded-full bg-[#4A6B5D] px-4 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#385448]"
          >
            Ir
          </button>
        </form>

        {/* Controles de tipografía y ambiente */}
        <div className="order-2 flex flex-wrap items-center gap-1.5 lg:order-3">
          <div
            className={`inline-flex items-center rounded-full border p-0.5 ${t.cardBg} ${t.border}`}
          >
            <button
              type="button"
              aria-label="Reducir tamaño de texto"
              onClick={onFontSizeDecrease}
              className="min-h-9 min-w-9 cursor-pointer rounded-full px-2.5 text-xs font-bold transition hover:bg-[#C88A36]/15"
            >
              A-
            </button>
            <button
              type="button"
              aria-label="Aumentar tamaño de texto"
              onClick={onFontSizeIncrease}
              className="min-h-9 min-w-9 cursor-pointer rounded-full px-2.5 text-xs font-bold transition hover:bg-[#C88A36]/15"
            >
              A+
            </button>
          </div>

          <button
            type="button"
            onClick={onFontToggle}
            aria-label="Alternar entre tipografía Serif y Sans"
            className={`inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition ${t.cardBg} ${t.border}`}
          >
            <Type className="size-3.5 text-[#C88A36]" aria-hidden />
            <span>{font === "serif" ? "Lora" : "Sans"}</span>
          </button>

          <div
            role="group"
            aria-label="Ambiente de lectura"
            className={`inline-flex items-center gap-1 rounded-full border p-1 ${t.cardBg} ${t.border}`}
          >
            <button
              type="button"
              onClick={() => onThemeChange("linen")}
              title="Modo Papel Lino"
              aria-label="Modo Papel Lino"
              aria-pressed={theme === "linen"}
              className={`flex size-8 cursor-pointer items-center justify-center rounded-full border transition ${
                theme === "linen"
                  ? "border-[#C88A36] bg-[#FAF8F5] text-[#1F2421] shadow-sm"
                  : "border-transparent bg-[#FAF8F5]/75 text-[#525B56]"
              }`}
            >
              <Sun className="size-3.5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => onThemeChange("sepia")}
              title="Modo Sepia Cálido"
              aria-label="Modo Sepia Cálido"
              aria-pressed={theme === "sepia"}
              className={`flex size-8 cursor-pointer items-center justify-center rounded-full border text-[11px] font-bold transition ${
                theme === "sepia"
                  ? "border-[#C88A36] bg-[#F4ECD8] text-[#3A2E21] shadow-sm"
                  : "border-transparent bg-[#F4ECD8]/80 text-[#6D5C48]"
              }`}
            >
              S
            </button>
            <button
              type="button"
              onClick={() => onThemeChange("night")}
              title="Modo Noche Sereno"
              aria-label="Modo Noche Sereno"
              aria-pressed={theme === "night"}
              className={`flex size-8 cursor-pointer items-center justify-center rounded-full border transition ${
                theme === "night"
                  ? "border-[#C88A36] bg-[#141B24] text-[#FAF8F5] shadow-sm"
                  : "border-transparent bg-[#141B24]/80 text-[#FAF8F5]"
              }`}
            >
              <Moon className="size-3.5" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
