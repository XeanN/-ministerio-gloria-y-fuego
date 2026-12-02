// Tipos compartidos y constantes de estilo para el lector bíblico RVR1960.
// Consumido por: BibleReader, BibleControlBar, BibleSelectorModal, BibleVerseBar.

import type { BibleBookIndex } from "@/data/biblia-index";

export type BibleBookData = {
  id: string;
  name: string;
  abbrev: string;
  testament: string;
  slug: string;
  chapters: string[][];
};

export type ReadingTheme = "linen" | "sepia" | "night";
export type ReadingFont = "serif" | "sans";
export type HighlightColor = "light-yellow" | "peace-green" | "sky-blue";
export type SelectorStep = "books" | "chapters";

export type SearchHit = {
  chapter: number;
  verse: number;
  text: string;
};

export type ParsedReference = {
  book: BibleBookIndex;
  chapter: number;
  verses: number[];
};

export type ThemeTokens = {
  label: string;
  pageBg: string;
  barBg: string;
  cardBg: string;
  text: string;
  muted: string;
  border: string;
  pillBg: string;
  pillText: string;
  verseNum: string;
  hoverVerse: string;
  selectedBg: string;
  modalBg: string;
  inputBg: string;
};

export const THEME_STYLES: Record<ReadingTheme, ThemeTokens> = {
  linen: {
    label: "Papel Lino",
    pageBg: "bg-[#FAF8F5]",
    barBg: "bg-[#FAF8F5]/90",
    cardBg: "bg-[#F2EFE9]",
    text: "text-[#1F2421]",
    muted: "text-[#525B56]",
    border: "border-[#1B365D]/12",
    pillBg: "bg-[#EEF3F0]",
    pillText: "text-[#1B365D]",
    verseNum: "text-[#C88A36]",
    hoverVerse: "hover:bg-[#F2EFE9]/75",
    selectedBg: "bg-[#C88A36]/12",
    modalBg: "bg-[#FAF8F5]",
    inputBg: "bg-[#F2EFE9]",
  },
  sepia: {
    label: "Sepia Cálido",
    pageBg: "bg-[#F4ECD8]",
    barBg: "bg-[#F4ECD8]/92",
    cardBg: "bg-[#EAE0C8]",
    text: "text-[#3A2E21]",
    muted: "text-[#6D5C48]",
    border: "border-[#3A2E21]/15",
    pillBg: "bg-[#E6DAC0]",
    pillText: "text-[#3A2E21]",
    verseNum: "text-[#B07628]",
    hoverVerse: "hover:bg-[#EAE0C8]/75",
    selectedBg: "bg-[#C88A36]/16",
    modalBg: "bg-[#F4ECD8]",
    inputBg: "bg-[#EAE0C8]",
  },
  night: {
    label: "Noche Sereno",
    pageBg: "bg-[#141B24]",
    barBg: "bg-[#141B24]/92",
    cardBg: "bg-[#1C2633]",
    text: "text-[#E8EDF4]",
    muted: "text-[#9AA8BA]",
    border: "border-[#FAF8F5]/12",
    pillBg: "bg-[#1F2C3C]",
    pillText: "text-[#E8EDF4]",
    verseNum: "text-[#C88A36]",
    hoverVerse: "hover:bg-[#1C2633]/80",
    selectedBg: "bg-[#C88A36]/18",
    modalBg: "bg-[#1A2330]",
    inputBg: "bg-[#141B24]",
  },
};

export const HIGHLIGHT_CLASSES: Record<HighlightColor, Record<ReadingTheme, string>> = {
  "light-yellow": { linen: "bg-[#FEF08A]/55", sepia: "bg-[#FDE047]/35", night: "bg-[#CA8A04]/30" },
  "peace-green": { linen: "bg-[#C7E6D5]/65", sepia: "bg-[#B8DEC9]/55", night: "bg-[#4A6B5D]/40" },
  "sky-blue": { linen: "bg-[#C7DCF0]/65", sepia: "bg-[#BDD4E8]/55", night: "bg-[#284875]/45" },
};

export const STORAGE_PREFS_KEY = "gyf_biblia_prefs_v1";
export const STORAGE_HIGHLIGHTS_KEY = "gyf_biblia_highlights_v1";
