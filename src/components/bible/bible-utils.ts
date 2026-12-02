// Funciones puras de búsqueda, normalización y parseo de referencias bíblicas.
// Consumido por: BibleReader. No tiene dependencias de UI ni de estado.

import { BIBLE_INDEX, type BibleBookIndex } from "@/data/biblia-index";
import type { ParsedReference } from "./bible-types";

const BOOK_ALIASES: Record<string, string> = {
  salmo: "salmos",
  cantar: "cantares",
  "cantar de los cantares": "cantares",
  "cantico de los canticos": "cantares",
  "1 cor": "1-corintios",
  "2 cor": "2-corintios",
  "1co": "1-corintios",
  "2co": "2-corintios",
  "1 corintio": "1-corintios",
  "2 corintio": "2-corintios",
  "1 tes": "1-tesalonicenses",
  "2 tes": "2-tesalonicenses",
  "1 tim": "1-timoteo",
  "2 tim": "2-timoteo",
  "1 sam": "1-samuel",
  "2 sam": "2-samuel",
  "1 rey": "1-reyes",
  "2 rey": "2-reyes",
  "1 cro": "1-cronicas",
  "2 cro": "2-cronicas",
  "1 ped": "1-pedro",
  "2 ped": "2-pedro",
  "1 jn": "1-juan",
  "2 jn": "2-juan",
  "3 jn": "3-juan",
  jn: "juan",
  rom: "romanos",
  ef: "efesios",
  fil: "filipenses",
  col: "colosenses",
  heb: "hebreos",
  apoc: "apocalipsis",
  gn: "genesis",
  gen: "genesis",
  ex: "exodo",
  sal: "salmos",
  prov: "proverbios",
  mt: "mateo",
  mat: "mateo",
  mr: "marcos",
  mar: "marcos",
  lc: "lucas",
  luc: "lucas",
  hch: "hechos",
};

export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function findBookByToken(token: string): BibleBookIndex | null {
  const norm = normalizeText(token);
  if (!norm) return null;

  const aliasSlug = BOOK_ALIASES[norm];
  if (aliasSlug) {
    const match = BIBLE_INDEX.find((b) => b.slug === aliasSlug);
    if (match) return match;
  }

  const exact = BIBLE_INDEX.find(
    (b) =>
      normalizeText(b.name) === norm ||
      normalizeText(b.abbrev) === norm ||
      b.slug === norm.replace(/\s+/g, "-"),
  );
  if (exact) return exact;

  if (norm.length >= 2) {
    return (
      BIBLE_INDEX.find(
        (b) =>
          normalizeText(b.name).startsWith(norm) ||
          normalizeText(b.abbrev).startsWith(norm),
      ) ?? null
    );
  }
  return null;
}

export function parseReferenceQuery(raw: string): ParsedReference | null {
  const cleaned = raw.trim().replace(/\s+/g, " ");
  const match = cleaned.match(
    /^([1-3]?\s*[A-Za-zÁÉÍÓÚÜÑáéíóúüñ.\s]+?)\s+(\d+)(?::(\d+)(?:-(\d+))?)?$/,
  );
  if (!match) return null;

  const bookPart = match[1].replace(/\./g, "").trim();
  const chapter = Number(match[2]);
  const startVerse = match[3] ? Number(match[3]) : null;
  const endVerse = match[4] ? Number(match[4]) : null;

  const book = findBookByToken(bookPart);
  if (!book || Number.isNaN(chapter) || chapter < 1 || chapter > book.chaptersCount) {
    return null;
  }

  const verses: number[] = [];
  if (startVerse && startVerse >= 1) {
    const last =
      endVerse && endVerse >= startVerse
        ? Math.min(endVerse, startVerse + 20)
        : startVerse;
    for (let v = startVerse; v <= last; v += 1) {
      verses.push(v);
    }
  }

  return { book, chapter, verses };
}

export function formatVerseSelection(verses: number[]): string {
  const sorted = [...verses].sort((a, b) => a - b);
  if (sorted.length === 0) return "";
  if (sorted.length === 1) return String(sorted[0]);

  const ranges: string[] = [];
  let start = sorted[0];
  let prev = sorted[0];

  for (let i = 1; i < sorted.length; i += 1) {
    const curr = sorted[i];
    if (curr === prev + 1) {
      prev = curr;
    } else {
      ranges.push(start === prev ? `${start}` : `${start}-${prev}`);
      start = curr;
      prev = curr;
    }
  }
  ranges.push(start === prev ? `${start}` : `${start}-${prev}`);
  return ranges.join(", ");
}
